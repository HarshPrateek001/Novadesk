import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js Polyhedral + Neural Constellation Sphere for About Us Hero
 * Inspired by Archex's interactive 3D hero, styled in NovaDesk's royal-blue / cyan-ice palette.
 * Supports gentle auto-rotation, cursor parallax, and full drag/click 3D Mode.
 */
export default function AboutHero3DSphere({ interactive = false }) {
  const hostRef = useRef(null);
  const interactiveRef = useRef(interactive);

  useEffect(() => {
    interactiveRef.current = interactive;
  }, [interactive]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof window === 'undefined') return undefined;

    let rafId = 0;
    let renderer = null;
    let resizeObs = null;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    const updateSize = () => {
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(updateSize);
      resizeObs.observe(host);
    }

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ─── Lighting ───
    const ambient = new THREE.AmbientLight(0x8da2ff, 1.1);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4f46e5, 1.8);
    rimLight.position.set(-6, -4, 4);
    scene.add(rimLight);

    // ─── 1. Outer Faceted Polyhedral Shell (Translucent Glass Triangles) ───
    const outerGeo = new THREE.IcosahedronGeometry(2.35, 2);
    const outerMat = new THREE.MeshPhongMaterial({
      color: 0x2e29ff,
      emissive: 0x16147a,
      emissiveIntensity: 0.45,
      shininess: 80,
      transparent: true,
      opacity: 0.22,
      flatShading: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    rootGroup.add(outerMesh);

    // Outer Wireframe Edges
    const wireGeo = new THREE.WireframeGeometry(outerGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x7b8cff,
      transparent: true,
      opacity: 0.48,
    });
    const wireLines = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(wireLines);

    // Subtle Secondary Counter-Rotating Accent Ring
    const accentGeo = new THREE.IcosahedronGeometry(2.58, 1);
    const accentWire = new THREE.WireframeGeometry(accentGeo);
    const accentMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    });
    const accentLines = new THREE.LineSegments(accentWire, accentMat);
    rootGroup.add(accentLines);

    // ─── 2. Inner Neural Node Constellation (Nodes + Connecting Lines) ───
    const innerGroup = new THREE.Group();
    rootGroup.add(innerGroup);

    const nodeCount = 46;
    const nodePositions = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i += 1) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = 1.42 + (i % 3) * 0.12;
      nodePositions.push(
        new THREE.Vector3(
          Math.cos(theta) * radiusAtY * r,
          y * r,
          Math.sin(theta) * radiusAtY * r
        )
      );
    }

    const pointsPos = new Float32Array(nodeCount * 3);
    nodePositions.forEach((v, i) => {
      pointsPos[i * 3] = v.x;
      pointsPos[i * 3 + 1] = v.y;
      pointsPos[i * 3 + 2] = v.z;
    });

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(pointsPos, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.11,
      transparent: true,
      opacity: 0.95,
    });
    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    innerGroup.add(pointsMesh);

    const lineCoords = [];
    for (let i = 0; i < nodeCount; i += 1) {
      for (let j = i + 1; j < nodeCount; j += 1) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.05) {
          lineCoords.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          );
        }
      }
    }
    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const netMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.52,
    });
    const netLines = new THREE.LineSegments(netGeo, netMat);
    innerGroup.add(netLines);

    // ─── Interaction State (Cursor Parallax + 3D Drag + Click Pulse) ───
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let pulseScale = 1;

    const onWindowPointerMove = (e) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetMouseX = nx;
      targetMouseY = ny;

      if (interactiveRef.current && isDragging) {
        const dx = e.clientX - prevPointerX;
        const dy = e.clientY - prevPointerY;
        dragVelY = dx * 0.0065;
        dragVelX = dy * 0.0065;
        rootGroup.rotation.y += dragVelY;
        rootGroup.rotation.x += dragVelX;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      }
    };

    const onCanvasPointerDown = (e) => {
      if (!interactiveRef.current) return;
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
      pulseScale = 1.09;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onWindowPointerUp = () => {
      if (isDragging) {
        isDragging = false;
        if (interactiveRef.current) {
          renderer.domElement.style.cursor = 'grab';
        }
      }
    };

    const canvas = renderer.domElement;
    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', onWindowPointerUp, { passive: true });
    canvas.addEventListener('pointerdown', onCanvasPointerDown);

    let lastTime = performance.now();
    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;
      pulseScale += (1 - pulseScale) * 0.08;

      if (!isDragging) {
        rootGroup.rotation.y += dt * (interactiveRef.current ? 0.24 : 0.16) + dragVelY;
        rootGroup.rotation.x += dragVelX;
        dragVelX *= 0.93;
        dragVelY *= 0.93;
      }

      innerGroup.rotation.y -= dt * 0.22;
      innerGroup.rotation.z += dt * 0.09;
      accentLines.rotation.y -= dt * 0.08;
      accentLines.rotation.x += dt * 0.05;

      // Cursor tilt reactivity
      const tiltStrength = interactiveRef.current ? 0.48 : 0.26;
      rootGroup.position.x = smoothMouseX * tiltStrength;
      rootGroup.position.y = -smoothMouseY * (tiltStrength * 0.75);
      rootGroup.scale.setScalar(pulseScale);

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeObs) resizeObs.disconnect();
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      canvas.removeEventListener('pointerdown', onCanvasPointerDown);
      outerGeo.dispose();
      outerMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      accentGeo.dispose();
      accentMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      netGeo.dispose();
      netMat.dispose();
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      style={{
        width: '100%',
        height: '100%',
        cursor: interactive ? 'grab' : 'default',
        pointerEvents: interactive ? 'auto' : 'none',
      }}
      aria-hidden="true"
    />
  );
}
