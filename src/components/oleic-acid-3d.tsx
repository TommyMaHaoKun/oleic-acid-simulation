"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  OLEIC_ALKENE_ATOMS,
  OLEIC_MODEL_ATOMS,
  OLEIC_MODEL_BONDS,
  OLEIC_MODEL_SOURCE,
} from "@/lib/oleic-model";
import styles from "./oleic-acid-3d.module.css";

type ViewerHandle = {
  reset: () => void;
  rotateHorizontal: (angle: number) => void;
  rotateVertical: (angle: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
};

function cssColor(element: HTMLElement, property: string, fallback: string) {
  return getComputedStyle(element).getPropertyValue(property).trim() || fallback;
}

export function OleicAcid3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ViewerHandle | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let disposeViewer = () => {};

    async function initializeViewer() {
      try {
        const [THREE, controlsModule] = await Promise.all([
          import("three"),
          import("three/addons/controls/OrbitControls.js"),
        ]);

        if (cancelled || !canvasRef.current || !frameRef.current) return;

        const canvas = canvasRef.current;
        const frame = frameRef.current;
        const renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        const controls = new controlsModule.OrbitControls(camera, canvas);
        controls.enableDamping = false;
        controls.enablePan = false;
        controls.enableRotate = true;
        controls.enableZoom = true;
        controls.rotateSpeed = 0.7;
        controls.zoomSpeed = 0.85;
        controls.zoomToCursor = true;

        scene.add(new THREE.HemisphereLight(0xffffff, 0x73737a, 2.1));
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
        keyLight.position.set(7, 8, 12);
        scene.add(keyLight);
        const fillLight = new THREE.DirectionalLight(0xaacfff, 1.2);
        fillLight.position.set(-8, -4, 6);
        scene.add(fillLight);

        const carbonMaterial = new THREE.MeshStandardMaterial({
          roughness: 0.42,
          metalness: 0.03,
        });
        const oxygenMaterial = new THREE.MeshStandardMaterial({
          roughness: 0.38,
          metalness: 0.02,
        });
        const bondMaterial = new THREE.MeshStandardMaterial({
          roughness: 0.5,
          metalness: 0.02,
        });
        const reactionMaterial = new THREE.MeshStandardMaterial({
          roughness: 0.36,
          metalness: 0.03,
        });
        const materials = [carbonMaterial, oxygenMaterial, bondMaterial, reactionMaterial];

        const sphereGeometry = new THREE.SphereGeometry(1, 28, 18);
        const cylinderGeometry = new THREE.CylinderGeometry(0.085, 0.085, 1, 14);
        const model = new THREE.Group();
        scene.add(model);

        const rawPositions = OLEIC_MODEL_ATOMS.map(
          ([, x, y, z]) => new THREE.Vector3(x, y, z),
        );
        const coordinateBounds = new THREE.Box3().setFromPoints(rawPositions);
        const coordinateCenter = coordinateBounds.getCenter(new THREE.Vector3());
        const positions = rawPositions.map((position) => position.clone().sub(coordinateCenter));
        const alkeneAtomSet = new Set<number>(OLEIC_ALKENE_ATOMS);

        OLEIC_MODEL_ATOMS.forEach(([element], index) => {
          const material = alkeneAtomSet.has(index)
            ? reactionMaterial
            : element === "O"
              ? oxygenMaterial
              : carbonMaterial;
          const atom = new THREE.Mesh(sphereGeometry, material);
          atom.position.copy(positions[index]);
          atom.scale.setScalar(element === "O" ? 0.46 : 0.41);
          model.add(atom);
        });

        const upAxis = new THREE.Vector3(0, 1, 0);
        const zAxis = new THREE.Vector3(0, 0, 1);
        const yAxis = new THREE.Vector3(0, 1, 0);

        function addBondSegment(
          start: InstanceType<typeof THREE.Vector3>,
          end: InstanceType<typeof THREE.Vector3>,
          material: InstanceType<typeof THREE.MeshStandardMaterial>,
        ) {
          const direction = end.clone().sub(start);
          const length = direction.length();
          const bond = new THREE.Mesh(cylinderGeometry, material);
          bond.position.copy(start).add(end).multiplyScalar(0.5);
          bond.quaternion.setFromUnitVectors(upAxis, direction.normalize());
          bond.scale.set(1, length, 1);
          model.add(bond);
        }

        OLEIC_MODEL_BONDS.forEach(([from, to, order]) => {
          const start = positions[from];
          const end = positions[to];
          const isAlkene = alkeneAtomSet.has(from) && alkeneAtomSet.has(to);
          const material = isAlkene ? reactionMaterial : bondMaterial;

          if (order === 1) {
            addBondSegment(start, end, material);
            return;
          }

          const bondDirection = end.clone().sub(start).normalize();
          const offset = new THREE.Vector3().crossVectors(bondDirection, zAxis);
          if (offset.lengthSq() < 0.01) offset.crossVectors(bondDirection, yAxis);
          offset.normalize().multiplyScalar(0.13);
          addBondSegment(start.clone().add(offset), end.clone().add(offset), material);
          addBondSegment(start.clone().sub(offset), end.clone().sub(offset), material);
        });

        model.rotation.set(-0.12, 0.16, -0.03);

        const render = () => renderer.render(scene, camera);

        function resize() {
          const width = Math.max(frame.clientWidth, 1);
          const height = Math.max(frame.clientHeight, 1);
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          render();
        }

        resize();

        const modelBounds = new THREE.Box3().setFromObject(model);
        const modelSize = modelBounds.getSize(new THREE.Vector3());
        const verticalFov = THREE.MathUtils.degToRad(camera.fov);
        const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * camera.aspect);
        const verticalDistance = modelSize.y / 2 / Math.tan(verticalFov / 2);
        const horizontalDistance = modelSize.x / 2 / Math.tan(horizontalFov / 2);
        const initialDistance = Math.max(verticalDistance, horizontalDistance) * 1.28;
        const initialCameraPosition = new THREE.Vector3(0, 0, initialDistance);

        camera.position.copy(initialCameraPosition);
        controls.target.set(0, 0, 0);
        controls.minDistance = initialDistance * 0.48;
        controls.maxDistance = initialDistance * 2.4;
        controls.update();
        controls.saveState();

        function applyTheme() {
          carbonMaterial.color.set(cssColor(frame, "--model-carbon", "#54545a"));
          oxygenMaterial.color.set(cssColor(frame, "--model-oxygen", "#d64545"));
          bondMaterial.color.set(cssColor(frame, "--model-bond", "#8e8e93"));
          reactionMaterial.color.set(cssColor(frame, "--accent", "#0066cc"));
          render();
        }

        applyTheme();

        const reset = () => {
          camera.position.copy(initialCameraPosition);
          camera.up.set(0, 1, 0);
          controls.target.set(0, 0, 0);
          controls.update();
          render();
        };

        viewerRef.current = {
          reset,
          rotateHorizontal: (angle) => {
            controls.rotateLeft(angle);
            controls.update();
            render();
          },
          rotateVertical: (angle) => {
            controls.rotateUp(angle);
            controls.update();
            render();
          },
          zoomIn: () => {
            controls.dollyIn(1.12);
            controls.update();
            render();
          },
          zoomOut: () => {
            controls.dollyOut(1.12);
            controls.update();
            render();
          },
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(frame);
        const themeObserver = new MutationObserver(applyTheme);
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });
        controls.addEventListener("change", render);

        const handleContextLoss = (event: Event) => {
          event.preventDefault();
          setFailed(true);
        };
        canvas.addEventListener("webglcontextlost", handleContextLoss);

        render();
        if (!cancelled) setReady(true);

        disposeViewer = () => {
          resizeObserver.disconnect();
          themeObserver.disconnect();
          controls.removeEventListener("change", render);
          canvas.removeEventListener("webglcontextlost", handleContextLoss);
          controls.dispose();
          sphereGeometry.dispose();
          cylinderGeometry.dispose();
          materials.forEach((material) => material.dispose());
          renderer.dispose();
          renderer.forceContextLoss();
          viewerRef.current = null;
        };
      } catch {
        if (!cancelled) setFailed(true);
      }
    }

    void initializeViewer();

    return () => {
      cancelled = true;
      disposeViewer();
    };
  }, []);

  function handleKeyboard(event: KeyboardEvent<HTMLCanvasElement>) {
    const viewer = viewerRef.current;
    if (!viewer) return;

    if (event.key === "ArrowLeft") viewer.rotateHorizontal(0.12);
    else if (event.key === "ArrowRight") viewer.rotateHorizontal(-0.12);
    else if (event.key === "ArrowUp") viewer.rotateVertical(0.12);
    else if (event.key === "ArrowDown") viewer.rotateVertical(-0.12);
    else if (event.key === "+" || event.key === "=") viewer.zoomIn();
    else if (event.key === "-" || event.key === "_") viewer.zoomOut();
    else return;

    event.preventDefault();
  }

  return (
    <div className={styles.viewer}>
      <div className={styles.canvasFrame} ref={frameRef}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          tabIndex={0}
          role="img"
          aria-label="Interactive ball-and-stick model of one computed oleic acid conformer"
          aria-describedby="model-controls model-boundary"
          onKeyDown={handleKeyboard}
        >
          Interactive 3D model of oleic acid.
        </canvas>

        {!ready && !failed && (
          <div className={styles.status} role="status">Loading molecular model…</div>
        )}
        {failed && (
          <div className={styles.status} role="alert">
            The 3D viewer is unavailable in this browser. The structural formula above remains an equivalent 2D reference.
          </div>
        )}

        <div className={styles.legend} aria-label="Model colour key">
          <span><i className={styles.carbon} />Carbon</span>
          <span><i className={styles.oxygen} />Oxygen</span>
          <span><i className={styles.alkene} />C9=C10</span>
        </div>
      </div>

      <div className={styles.controlBar} id="model-controls">
        <p>Drag to rotate · Scroll or pinch to zoom · Arrow keys and +/− also work</p>
        <button type="button" onClick={() => viewerRef.current?.reset()} disabled={!ready || failed}>
          Reset view
        </button>
      </div>

      <div className={styles.modelFacts}>
        <div>
          <span>Representation</span>
          <strong>Ball-and-stick · heavy atoms</strong>
        </div>
        <div>
          <span>Displayed structure</span>
          <strong>18 carbon · 2 oxygen</strong>
        </div>
        <div>
          <span>Coordinate source</span>
          <a href={OLEIC_MODEL_SOURCE} target="_blank" rel="noreferrer">PubChem CID 445639 ↗</a>
        </div>
      </div>

      <p className={styles.boundary} id="model-boundary">
        This is one computed PubChem 3D conformer, not a single fixed shape. Oleic acid can adopt many conformations around its single bonds. Hydrogen atoms are omitted for clarity; distances and atom sizes are representational.
      </p>
    </div>
  );
}
