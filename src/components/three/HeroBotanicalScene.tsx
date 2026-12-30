"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Restrained atmospheric WebGL layer for the hero photograph.
 * Renders slow, warm ambient dust motes with subtle pointer and scroll parallax
 * — no floating CGI shapes competing with the real macro photography.
 */
export function HeroBotanicalScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.z = 11;

    // Fine warm particulate field (like sunlit airborne turmeric/spice dust)
    const count = 220;
    const positions = new Float32Array(count * 3);
    const drifts = new Float32Array(count * 2);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      drifts[i * 2] = 0.002 + Math.random() * 0.0035;
      drifts[i * 2 + 1] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 48;
    spriteCanvas.height = 48;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(24, 24, 1, 24, 24, 22);
      grad.addColorStop(0, "rgba(248, 232, 188, 0.9)");
      grad.addColorStop(0.4, "rgba(207, 160, 72, 0.35)");
      grad.addColorStop(1, "rgba(207, 160, 72, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 48, 48);
    }
    const texture = new THREE.CanvasTexture(spriteCanvas);

    const material = new THREE.PointsMaterial({
      size: 0.12,
      map: texture,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollRatio = 0;
    let isVisible = true;
    let isTabActive = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 600), 1.2);
    };

    const onVisibility = () => {
      isTabActive = !document.hidden;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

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

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const draw = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      points.rotation.y = pointer.x * 0.06;
      points.rotation.x = -pointer.y * 0.04;
      camera.position.z = 11 - scrollRatio * 1.4;
      camera.position.y = -scrollRatio * 0.35;

      if (!prefersReduced) {
        const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < count; i++) {
          const speed = drifts[i * 2];
          const phase = drifts[i * 2 + 1];
          let y = attr.getY(i) + speed;
          let x = attr.getX(i) + Math.sin(t * 0.25 + phase) * 0.0012;
          if (y > 5.2) y = -5.2;
          if (x > 9.5) x = -9.5;
          if (x < -9.5) x = 9.5;
          attr.setXY(i, x, y);
        }
        attr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (isVisible && isTabActive) draw();
    };

    draw();
    if (!prefersReduced) rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
