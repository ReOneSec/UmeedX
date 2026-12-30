"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import countries110m from "world-atlas/countries-110m.json";
import { INDIA_ORIGIN, type TradePort } from "@/data/trade";

interface GlobalTradeGlobeProps {
  ports: TradePort[];
  selectedPortId: string;
  onSelectPort: (portId: string) => void;
}

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Renders genuine Natural Earth 110m country geometry onto an equirectangular
 * 2048x1024 canvas texture for crisp cartographic accuracy.
 */
function buildCartographicTexture(): THREE.CanvasTexture {
  const W = 2048;
  const H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Matte deep olive-charcoal ocean
  ctx.fillStyle = "#191c14";
  ctx.fillRect(0, 0, W, H);

  // Fine graticule lines every 30 degrees
  ctx.strokeStyle = "rgba(154, 165, 130, 0.13)";
  ctx.lineWidth = 1;
  for (let lng = -180; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * W;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * H;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  const topology = countries110m as unknown as Topology<{
    countries: GeometryCollection;
  }>;
  const geo = feature(topology, topology.objects.countries);

  const project = (lng: number, lat: number): [number, number] => [
    ((lng + 180) / 360) * W,
    ((90 - lat) / 180) * H,
  ];

  const drawRing = (ring: number[][]) => {
    let prevLng: number | null = null;
    ring.forEach(([lng, lat], i) => {
      const [x, y] = project(lng, lat);
      // Avoid horizontal seam streaks across the antimeridian
      if (i === 0 || (prevLng !== null && Math.abs(lng - prevLng) > 180)) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      prevLng = lng;
    });
    ctx.closePath();
  };

  geo.features.forEach((f) => {
    const geom = f.geometry;
    if (!geom) return;
    const isIndia = String(f.id) === "356";

    ctx.beginPath();
    if (geom.type === "Polygon") {
      geom.coordinates.forEach(drawRing);
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach((poly) => poly.forEach(drawRing));
    }

    ctx.fillStyle = isIndia ? "#b58328" : "#6f7856";
    ctx.fill();
    ctx.strokeStyle = isIndia ? "#cfa048" : "rgba(25, 28, 20, 0.72)";
    ctx.lineWidth = isIndia ? 1.5 : 0.85;
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Interactive 3D export route globe using real Natural Earth country geometry.
 */
export function GlobalTradeGlobe({
  ports,
  selectedPortId,
  onSelectPort,
}: GlobalTradeGlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedPortId);
  const focusRef = useRef<{ rotY: number; rotX: number } | null>(null);

  useEffect(() => {
    selectedRef.current = selectedPortId;
    const found = ports.find((p) => p.id === selectedPortId);
    if (found) {
      const v = latLngToVector3(found.lat, found.lng, 1);
      focusRef.current = {
        rotY: -Math.atan2(v.x, v.z),
        rotX: Math.max(-0.55, Math.min(0.65, Math.asin(v.y) * 0.72)),
      };
    }
  }, [selectedPortId, ports]);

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

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
    camera.position.set(0, 0.1, 6.5);

    scene.add(new THREE.HemisphereLight(0xf6f0dc, 0x161810, 1.35));
    const key = new THREE.DirectionalLight(0xfff1d2, 1.6);
    key.position.set(5, 3, 6);
    scene.add(key);

    const RADIUS = 2.08;
    const group = new THREE.Group();
    scene.add(group);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const earthTex = buildCartographicTexture();
    const sphereGeo = new THREE.SphereGeometry(RADIUS, 64, 48);
    const sphereMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.9,
      metalness: 0.04,
    });
    group.add(new THREE.Mesh(sphereGeo, sphereMat));
    geometries.push(sphereGeo);
    materials.push(sphereMat);

    // Origin marker on India
    const indiaPos = latLngToVector3(INDIA_ORIGIN.lat, INDIA_ORIGIN.lng, RADIUS * 1.012);
    const originGeo = new THREE.SphereGeometry(0.056, 16, 14);
    const originMat = new THREE.MeshBasicMaterial({ color: 0xe6be68 });
    const originDot = new THREE.Mesh(originGeo, originMat);
    originDot.position.copy(indiaPos);
    group.add(originDot);
    geometries.push(originGeo);
    materials.push(originMat);

    interface ArcItem {
      portId: string;
      curve: THREE.QuadraticBezierCurve3;
      lineMat: THREE.MeshBasicMaterial;
      marker: THREE.Mesh;
      markerMat: THREE.MeshBasicMaterial;
      packet: THREE.Mesh;
      phase: number;
    }

    const arcs: ArcItem[] = [];
    const markerGeo = new THREE.SphereGeometry(0.045, 14, 12);
    const packetGeo = new THREE.SphereGeometry(0.028, 10, 8);
    geometries.push(markerGeo, packetGeo);

    ports.forEach((port, idx) => {
      const endPos = latLngToVector3(port.lat, port.lng, RADIUS * 1.012);
      const dist = indiaPos.distanceTo(endPos);
      const mid = indiaPos
        .clone()
        .add(endPos)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(RADIUS + Math.max(0.28, dist * 0.28));

      const curve = new THREE.QuadraticBezierCurve3(indiaPos, mid, endPos);
      const tubeGeo = new THREE.TubeGeometry(curve, 52, 0.0085, 6, false);
      const lineMat = new THREE.MeshBasicMaterial({
        color: 0xcfa048,
        transparent: true,
        opacity: 0.38,
      });
      group.add(new THREE.Mesh(tubeGeo, lineMat));
      geometries.push(tubeGeo);
      materials.push(lineMat);

      const markerMat = new THREE.MeshBasicMaterial({ color: 0xf2efe7 });
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.copy(endPos);
      marker.userData = { portId: port.id };
      group.add(marker);
      materials.push(markerMat);

      const packetMat = new THREE.MeshBasicMaterial({ color: 0xf3d484 });
      const packet = new THREE.Mesh(packetGeo, packetMat);
      group.add(packet);
      materials.push(packetMat);

      arcs.push({
        portId: port.id,
        curve,
        lineMat,
        marker,
        markerMat,
        packet,
        phase: idx * 0.14,
      });
    });

    // Orient toward India on initial load
    const indiaInit = latLngToVector3(INDIA_ORIGIN.lat, INDIA_ORIGIN.lng, 1);
    let rotY = -Math.atan2(indiaInit.x, indiaInit.z);
    let rotX = 0.26;
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    let idleTimer = 0;
    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      focusRef.current = null;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
      rotY += dx * 0.007;
      rotX = Math.max(-0.7, Math.min(0.8, rotX + dy * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
      idleTimer = 2.4;
    };
    const onUp = (e: PointerEvent) => {
      const clicked = isDragging && !dragMoved;
      isDragging = false;
      if (clicked) {
        const rect = renderer.domElement.getBoundingClientRect();
        ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(arcs.map((a) => a.marker));
        if (hits.length > 0 && hits[0].object.userData?.portId) {
          onSelectPort(String(hits[0].object.userData.portId));
        }
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.04 }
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

    const draw = () => {
      const t = clock.getElapsedTime();
      if (!isDragging) {
        if (focusRef.current) {
          let diffY = focusRef.current.rotY - rotY;
          diffY = Math.atan2(Math.sin(diffY), Math.cos(diffY));
          rotY += diffY * 0.06;
          rotX += (focusRef.current.rotX - rotX) * 0.06;
        } else if (idleTimer > 0) {
          idleTimer -= 0.016;
        } else if (!prefersReduced) {
          rotY += 0.0014;
        }
      }

      group.rotation.y = rotY;
      group.rotation.x = rotX;

      for (const a of arcs) {
        const active = a.portId === selectedRef.current;
        a.lineMat.opacity = active ? 0.96 : 0.28;
        a.lineMat.color.setHex(active ? 0xebc466 : 0xa38b4a);
        a.markerMat.color.setHex(active ? 0xebc466 : 0xf2efe7);
        a.marker.scale.setScalar(active ? 1.45 : 0.9);
        const u = prefersReduced ? 0.5 : (t * 0.2 + a.phase) % 1;
        a.packet.position.copy(a.curve.getPoint(u));
        a.packet.scale.setScalar(active ? 1.3 : 0.72);
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (isVisible) draw();
    };
    draw();
    if (!prefersReduced) rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      earthTex.dispose();
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [ports, onSelectPort]);

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full touch-none select-none sm:h-[420px] lg:h-[460px]"
      aria-label="Global shipping routes from India. Drag to rotate or click a port marker."
    />
  );
}
