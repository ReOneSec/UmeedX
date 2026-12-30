"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { SpecimenKind } from "@/data/products";

interface ProductSpecimenCanvasProps {
  kind: SpecimenKind;
}

/**
 * Interactive drag-to-rotate Three.js form study for each commodity.
 * Restrained studio lighting on a flat dark espresso field.
 */
export function ProductSpecimenCanvas({ kind }: ProductSpecimenCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 280;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0.2, 6.2);

    scene.add(new THREE.HemisphereLight(0xf5efe0, 0x221f17, 1.05));
    const key = new THREE.DirectionalLight(0xfff1d6, 2.2);
    key.position.set(4.5, 5, 5.5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xc2c8a8, 0.7);
    fill.position.set(-4.5, -1, -3);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const gTrack = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const mTrack = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    if (kind === "haldi") {
      const skin = mTrack(new THREE.MeshStandardMaterial({ color: 0xb97618, roughness: 0.65 }));
      const core = mTrack(new THREE.MeshStandardMaterial({ color: 0xde9a22, roughness: 0.5 }));
      const curves = [
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.5, -0.3, 0.15),
          new THREE.Vector3(-0.5, 0.08, 0.1),
          new THREE.Vector3(0.45, -0.05, -0.05),
          new THREE.Vector3(1.45, 0.2, -0.15),
        ]),
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.3, 0.05, 0.08),
          new THREE.Vector3(0.0, 0.55, 0.3),
          new THREE.Vector3(0.55, 0.82, 0.22),
        ]),
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.85, -0.1, 0.12),
          new THREE.Vector3(-0.6, -0.62, -0.22),
          new THREE.Vector3(-0.1, -0.78, -0.3),
        ]),
      ];
      curves.forEach((curve, idx) => {
        const radius = idx === 0 ? 0.32 : 0.21;
        const tube = gTrack(new THREE.TubeGeometry(curve, 56, radius, 20, false));
        const pos = tube.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const z = pos.getZ(i);
          const n = 1 + 0.065 * Math.sin(x * 11 + y * 5 + z * 3);
          pos.setXYZ(i, x, y * n, z * n);
        }
        tube.computeVertexNormals();
        group.add(new THREE.Mesh(tube, skin));
        const cap = gTrack(new THREE.SphereGeometry(radius * 0.95, 16, 14));
        const c1 = new THREE.Mesh(cap, idx === 0 ? core : skin);
        c1.position.copy(curve.getPoint(0));
        group.add(c1);
        const c2 = new THREE.Mesh(cap, idx === 1 ? core : skin);
        c2.position.copy(curve.getPoint(1));
        group.add(c2);
      });
    } else if (kind === "ginger") {
      const bark = mTrack(new THREE.MeshStandardMaterial({ color: 0x997c4a, roughness: 0.78 }));
      const flesh = mTrack(new THREE.MeshStandardMaterial({ color: 0xe2cf9d, roughness: 0.52 }));
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.3, -0.15, 0),
        new THREE.Vector3(-0.35, 0.22, 0.18),
        new THREE.Vector3(0.55, -0.1, -0.1),
        new THREE.Vector3(1.22, 0.32, 0.12),
      ]);
      const body = gTrack(new THREE.TubeGeometry(curve, 48, 0.36, 20, false));
      const bp = body.attributes.position;
      for (let i = 0; i < bp.count; i++) {
        const x = bp.getX(i);
        const y = bp.getY(i);
        const z = bp.getZ(i);
        const n = 1 + 0.1 * Math.sin(x * 7) * Math.cos(z * 4);
        bp.setXYZ(i, x, y * n, z * n);
      }
      body.computeVertexNormals();
      group.add(new THREE.Mesh(body, bark));
      const sliceGeo = gTrack(new THREE.CylinderGeometry(0.6, 0.6, 0.12, 32));
      const rimGeo = gTrack(new THREE.TorusGeometry(0.6, 0.055, 10, 32));
      [
        { p: [-1.02, -0.66, 0.8], r: [1.1, 0.3, -0.4] },
        { p: [0.9, -0.6, 0.88], r: [1.25, -0.42, 0.22] },
      ].forEach((s) => {
        const sg = new THREE.Group();
        sg.add(new THREE.Mesh(sliceGeo, flesh));
        const rm = new THREE.Mesh(rimGeo, bark);
        rm.rotation.x = Math.PI / 2;
        sg.add(rm);
        sg.position.set(s.p[0], s.p[1], s.p[2]);
        sg.rotation.set(s.r[0], s.r[1], s.r[2]);
        group.add(sg);
      });
    } else if (kind === "jute") {
      // Three-strand plaited golden jute braid (classic over-under braid curve)
      const strandColors = [0xc89a44, 0xb28130, 0xd4a954];
      const subStrands = 3; // fine fibers per plait arm for realistic volume
      for (let arm = 0; arm < 3; arm++) {
        const phase = (arm / 3) * Math.PI * 2;
        for (let sub = 0; sub < subStrands; sub++) {
          const offsetAngle = (sub / subStrands) * Math.PI * 2;
          const pts: THREE.Vector3[] = [];
          for (let t = 0; t <= 48; t++) {
            const u = t / 48;
            const x = (u - 0.5) * 3.8;
            const braidT = u * Math.PI * 4.5 + phase;
            const centerY = Math.sin(braidT) * 0.42;
            const centerZ = Math.sin(braidT * 2) * 0.14;
            const microR = 0.085;
            const twist = u * Math.PI * 8 + offsetAngle;
            pts.push(
              new THREE.Vector3(
                x,
                centerY + Math.cos(twist) * microR,
                centerZ + Math.sin(twist) * microR
              )
            );
          }
          const geo = gTrack(
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.11, 10, false)
          );
          const mat = mTrack(
            new THREE.MeshStandardMaterial({
              color: strandColors[arm],
              roughness: 0.88,
            })
          );
          group.add(new THREE.Mesh(geo, mat));
        }
      }
    } else if (kind === "makhana") {
      const puffMat = mTrack(new THREE.MeshStandardMaterial({ color: 0xf1ead8, roughness: 0.9 }));
      const speckMat = mTrack(new THREE.MeshStandardMaterial({ color: 0x563d28, roughness: 0.92 }));
      const geo = gTrack(new THREE.SphereGeometry(0.54, 24, 20));
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const d = 1 + 0.1 * Math.sin(vx * 6 + vz * 5) + 0.07 * Math.cos(vy * 6 - vx * 4);
        pos.setXYZ(i, vx * d, vy * d * 0.93, vz * d);
      }
      geo.computeVertexNormals();
      const capGeo = gTrack(new THREE.SphereGeometry(0.15, 10, 8));
      [
        { p: [0, 0.08, 0], s: 1.0 },
        { p: [1.0, 0.38, 0.3], s: 0.74 },
        { p: [-1.02, 0.32, -0.18], s: 0.78 },
        { p: [0.62, -0.64, -0.58], s: 0.7 },
        { p: [-0.68, -0.56, 0.66], s: 0.66 },
      ].forEach((item, idx) => {
        const g = new THREE.Group();
        g.add(new THREE.Mesh(geo, puffMat));
        const eye = new THREE.Mesh(capGeo, speckMat);
        eye.position.set(0.3, 0.32, 0.22);
        eye.scale.set(1.05, 0.45, 0.8);
        g.add(eye);
        g.position.set(item.p[0], item.p[1], item.p[2]);
        g.scale.setScalar(item.s);
        g.rotation.set(idx * 0.6, idx * 0.9, 0.1);
        group.add(g);
      });
    } else if (kind === "coconut") {
      const shellMat = mTrack(new THREE.MeshStandardMaterial({ color: 0x523721, roughness: 0.95, side: THREE.DoubleSide }));
      const fleshMat = mTrack(new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.42, side: THREE.DoubleSide }));
      const outer = gTrack(new THREE.SphereGeometry(1.36, 36, 22, 0, Math.PI * 2, Math.PI * 0.46, Math.PI * 0.54));
      const inner = gTrack(new THREE.SphereGeometry(1.18, 36, 22, 0, Math.PI * 2, Math.PI * 0.47, Math.PI * 0.53));
      const rim = gTrack(new THREE.TorusGeometry(1.26, 0.1, 14, 44));
      const bowl = new THREE.Group();
      bowl.add(new THREE.Mesh(outer, shellMat));
      bowl.add(new THREE.Mesh(inner, fleshMat));
      const rimMesh = new THREE.Mesh(rim, fleshMat);
      rimMesh.rotation.x = Math.PI / 2;
      rimMesh.position.y = 0.17;
      bowl.add(rimMesh);
      bowl.rotation.set(0.42, 0.2, -0.15);
      bowl.position.y = -0.05;
      group.add(bowl);
    } else {
      const seedGeo = gTrack(new THREE.SphereGeometry(0.13, 12, 10));
      seedGeo.scale(0.62, 1.32, 0.42);
      const ivory = mTrack(new THREE.MeshStandardMaterial({ color: 0xefe5ce, roughness: 0.48 }));
      const tan = mTrack(new THREE.MeshStandardMaterial({ color: 0xc29e64, roughness: 0.54 }));
      const dark = mTrack(new THREE.MeshStandardMaterial({ color: 0x2a2722, roughness: 0.36 }));
      const n = 78;
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const theta = golden * i;
        const s = 1.32 + (i % 4) * 0.08;
        const mesh = new THREE.Mesh(seedGeo, i % 6 === 0 ? dark : i % 3 === 0 ? tan : ivory);
        mesh.position.set(Math.cos(theta) * r * s, y * 1.12, Math.sin(theta) * r * s);
        mesh.rotation.set(theta * 0.5, y * 1.2, i * 0.2);
        group.add(mesh);
      }
    }

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetY = 0.35;
    let targetX = 0.15;
    let rotY = 0.35;
    let rotX = 0.15;
    let rafId = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetY += (e.clientX - lastX) * 0.01;
      targetX = Math.max(-0.85, Math.min(0.85, targetX + (e.clientY - lastY) * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    const render = () => {
      if (!isDragging && !prefersReduced) targetY += 0.004;
      rotY += (targetY - rotY) * 0.08;
      rotX += (targetX - rotX) * 0.08;
      group.rotation.y = rotY;
      group.rotation.x = rotX;
      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      render();
    };
    render();
    if (!prefersReduced) rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [kind]);

  return (
    <div
      ref={containerRef}
      className="relative h-64 w-full touch-none select-none overflow-hidden sm:h-72"
      aria-label="Interactive 3D commodity form study. Drag to rotate."
    />
  );
}
