"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { PrototypePart } from "@/content/prototype-copy";

const MODEL_URL = "/prototype/bioear-v5.glb";
const TARGET: [number, number, number] = [0, 0.05, 0.15];
const DISTANCE = 7.8;
const ELEVATION = 0.28; // radians above the horizon

const PRESETS = [
  { label: "Front", view: 25 },
  { label: "Side", view: 90 },
  { label: "Back", view: 200 },
];

type Status = "loading" | "ready" | "error";

// Interactive 3D model of the v5 headband worn on a stylised head. Drag to orbit, scroll or
// pinch to zoom. Numbered markers follow their part and fade when the head hides them.
export function PrototypeViewer({
  parts,
  activeId,
  onSelect,
}: {
  parts: PrototypePart[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const flyToRef = useRef<(view: number) => void>(() => {});
  const [status, setStatus] = useState<Status>("loading");
  const partsRef = useRef(parts);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
      const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setStatus("error");
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.domElement.style.touchAction = "none";
      renderer.domElement.setAttribute("aria-hidden", "true");
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      const target = new THREE.Vector3(...TARGET);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e2f5, 2.2));
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(3, 5, -4);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xdfe9ff, 0.8);
      rim.position.set(-4, 2, 5);
      scene.add(rim);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(target);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 4.5;
      controls.maxDistance = 11;
      controls.minPolarAngle = 0.25;
      controls.maxPolarAngle = Math.PI - 0.5;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controls.autoRotate = !reduceMotion;
      controls.autoRotateSpeed = 0.6;

      const placeCamera = (viewDeg: number, dist = DISTANCE) => {
        const t = (viewDeg * Math.PI) / 180;
        camera.position.set(
          target.x + Math.sin(t) * Math.cos(ELEVATION) * dist,
          target.y + Math.sin(ELEVATION) * dist,
          target.z - Math.cos(t) * Math.cos(ELEVATION) * dist
        );
        camera.lookAt(target);
      };
      placeCamera(40);
      controls.update();

      // Smoothly orbit to a given view angle (used by the part list and the view buttons).
      let flight: { from: number; to: number; start: number } | null = null;
      const currentAngle = () => {
        const v = camera.position.clone().sub(target);
        return (Math.atan2(v.x, -v.z) * 180) / Math.PI;
      };
      flyToRef.current = (view: number) => {
        controls.autoRotate = false;
        const from = currentAngle();
        let to = view;
        while (to - from > 180) to -= 360;
        while (to - from < -180) to += 360;
        if (reduceMotion) {
          placeCamera(to, camera.position.distanceTo(target));
          return;
        }
        flight = { from, to, start: performance.now() };
      };
      const stopAutoRotate = () => {
        controls.autoRotate = false;
        flight = null;
      };
      controls.addEventListener("start", stopAutoRotate);

      const pickables: InstanceType<typeof THREE.Mesh>[] = [];
      new GLTFLoader().load(
        MODEL_URL,
        (gltf) => {
          if (disposed) return;
          gltf.scene.traverse((obj) => {
            const mesh = obj as InstanceType<typeof THREE.Mesh>;
            if (!mesh.isMesh) return;
            pickables.push(mesh);
            const mat = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>;
            // The printed parts have hard edges; flat shading keeps them crisp.
            if (!["head", "ears"].includes(mesh.name)) {
              mat.flatShading = true;
              mat.needsUpdate = true;
            }
          });
          scene.add(gltf.scene);
          setStatus("ready");
        },
        undefined,
        () => !disposed && setStatus("error")
      );

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(mount);
      resize();

      const raycaster = new THREE.Raycaster();
      const p = new THREE.Vector3();
      const dir = new THREE.Vector3();
      let frame = 0;

      const tick = (now: number) => {
        frame = requestAnimationFrame(tick);
        if (flight) {
          const k = Math.min(1, (now - flight.start) / 900);
          const e = 1 - Math.pow(1 - k, 3);
          placeCamera(flight.from + (flight.to - flight.from) * e, camera.position.distanceTo(target));
          if (k >= 1) flight = null;
        }
        controls.update();
        renderer.render(scene, camera);

        // Move each marker to its part on screen; fade it when the head is in the way.
        const { clientWidth: w, clientHeight: h } = mount;
        for (const part of partsRef.current) {
          const el = markerRefs.current[part.id];
          if (!el) continue;
          p.set(...part.anchor);
          const dist = camera.position.distanceTo(p);
          dir.copy(p).sub(camera.position).normalize();
          raycaster.set(camera.position, dir);
          raycaster.far = dist;
          const hidden = pickables.length > 0 && raycaster.intersectObjects(pickables, false).some((hit) => hit.distance < dist - 0.12);
          p.project(camera);
          el.style.left = `${((p.x + 1) / 2) * w}px`;
          el.style.top = `${((1 - p.y) / 2) * h}px`;
          el.style.opacity = hidden ? "0.25" : "1";
          el.style.pointerEvents = hidden ? "none" : "auto";
        }
      };
      frame = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        controls.removeEventListener("start", stopAutoRotate);
        controls.dispose();
        scene.traverse((obj) => {
          const mesh = obj as InstanceType<typeof THREE.Mesh>;
          if (mesh.isMesh) {
            mesh.geometry.dispose();
            (mesh.material as InstanceType<typeof THREE.Material>).dispose();
          }
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  // Turn the model to face whichever part is selected, from a marker or from the part list.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const part = parts.find((p) => p.id === activeId);
    if (part) flyToRef.current(part.view);
  }, [activeId, parts]);

  return (
    <div>
      <div className="relative aspect-square w-full cursor-grab overflow-hidden rounded-[32px] bg-white/60 active:cursor-grabbing">
        <div ref={mountRef} className="absolute inset-0" />

        {status !== "ready" && (
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-sm text-gray">
            {status === "loading" ? "Loading the 3D model…" : "The 3D model couldn't load in this browser. The parts are listed alongside."}
          </div>
        )}

        {status === "ready" &&
          parts.map((part) => {
            const isActive = part.id === activeId;
            return (
              <button
                key={part.id}
                ref={(el) => {
                  markerRefs.current[part.id] = el;
                }}
                type="button"
                onClick={() => onSelect(part.id)}
                aria-pressed={isActive}
                aria-label={`${part.number}. ${part.name}`}
                className={cn(
                  "absolute left-0 top-0 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-semibold transition-[opacity,transform,background-color] duration-200",
                  isActive
                    ? "scale-110 border-ink bg-ink text-white shadow-[0_0_0_6px_rgba(32,35,42,0.08)]"
                    : "border-ink/20 bg-white text-ink hover:border-ink/50"
                )}
              >
                {part.number}
              </button>
            );
          })}

        <p className="pointer-events-none absolute bottom-4 left-0 right-0 text-center text-xs text-gray">
          Drag to turn · scroll or pinch to zoom
        </p>
      </div>

      <div className="mt-4 flex justify-center gap-2" aria-label="Camera views">
        {PRESETS.map((v) => (
          <button
            key={v.label}
            type="button"
            onClick={() => flyToRef.current(v.view)}
            className="rounded-full border border-ink/10 px-4 py-1.5 text-sm text-gray transition-colors hover:border-ink/30 hover:text-ink"
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}
