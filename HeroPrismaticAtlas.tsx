import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface FacetData {
  center: THREE.Vector3;
  normal: THREE.Vector3;
  quaternion: THREE.Quaternion;
  scale: number;
  baseOffset: number;
  currentOffset: number;
  phase: number;
}

function buildTrianglePanelGeometry(): THREE.ExtrudeGeometry {
  // Equilateral-ish unit triangle in XY plane, extruded slightly for machined thickness
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.56);
  shape.lineTo(-0.485, -0.28);
  shape.lineTo(0.485, -0.28);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.02,
    bevelEnabled: false,
  });
  geo.center();
  return geo;
}

export function HeroPrismaticAtlas({ interactive, onReady }: { interactive: boolean; onReady: (ready: boolean) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const interactiveRef = useRef(interactive);
  const [dragging, setDragging] = useState(false);


  useEffect(() => {
    interactiveRef.current = interactive;
  }, [interactive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onReady(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 640;

    // Cap DPR at 1.5 to cut HiDPI fragment load by ~44% on normal laptops
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const parentEl = container.parentElement;
    const baseW = parentEl?.clientWidth || width;
    const baseH = parentEl?.clientHeight || height;
    const baseAspect = baseW / Math.max(baseH, 1);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, (6.7 * (height / Math.max(baseH, 1))) / Math.min(1, baseAspect));

    // Soft, luminous lighting rig so facets blend smoothly into the light backdrop
    const hemi = new THREE.HemisphereLight(0xeaf3ff, 0x19255d, 1.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xe1efff, 2.2);
    keyLight.position.set(5, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x87baff, 1.45);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const innerLight = new THREE.PointLight(0x4972ff, 3.2, 9);
    innerLight.position.set(0, 0, 0);
    scene.add(innerLight);

    // Master Atlas Group
    const atlasGroup = new THREE.Group();
    atlasGroup.rotation.set(0.28, -0.4, 0.12);
    scene.add(atlasGroup);

    // 1. Outer Articulated Geodesic Facets (InstancedMesh)
    const baseIco = new THREE.IcosahedronGeometry(1.75, isMobile ? 1 : 2);
    const posAttr = baseIco.getAttribute("position");
    const faceCount = posAttr.count / 3;

    const facets: FacetData[] = [];
    const upVec = new THREE.Vector3(0, 0, 1);
    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();
    const edge1 = new THREE.Vector3();
    const edge2 = new THREE.Vector3();

    for (let i = 0; i < faceCount; i++) {
      vA.fromBufferAttribute(posAttr, i * 3);
      vB.fromBufferAttribute(posAttr, i * 3 + 1);
      vC.fromBufferAttribute(posAttr, i * 3 + 2);

      const center = new THREE.Vector3()
        .add(vA)
        .add(vB)
        .add(vC)
        .divideScalar(3);

      edge1.subVectors(vB, vA);
      edge2.subVectors(vC, vA);
      const normal = new THREE.Vector3().crossVectors(edge1, edge2).normalize();
      if (normal.dot(center) < 0) normal.negate();

      // Scale triangle panel to match edge length cleanly with slight machined gap
      const avgEdge =
        (vA.distanceTo(vB) + vB.distanceTo(vC) + vC.distanceTo(vA)) / 3;
      const scale = avgEdge * 0.88;

      const quaternion = new THREE.Quaternion().setFromUnitVectors(upVec, normal);
      // Slight intentional architectural variation in depth
      const baseOffset = ((i * 37) % 11) * 0.008;

      facets.push({
        center,
        normal,
        quaternion,
        scale,
        baseOffset,
        currentOffset: baseOffset,
        phase: (i * 0.43) % (Math.PI * 2),
      });
    }

    const panelGeo = buildTrianglePanelGeometry();
    const panelMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0x172556),
      emissiveIntensity: 0.28,
      roughness: 0.28,
      metalness: 0.12,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    const instancedPanels = new THREE.InstancedMesh(panelGeo, panelMat, faceCount);

    // Facet colors deepen when interaction is enabled.
    const passivePalette = [
      new THREE.Color(0x314baf),
      new THREE.Color(0x477de4),
      new THREE.Color(0x26368f),
      new THREE.Color(0x769ce8),
      new THREE.Color(0x5161ee),
      new THREE.Color(0x6ed6ff),
    ];

    const activePalette = [
      new THREE.Color(0x2523ad),
      new THREE.Color(0x394ddd),
      new THREE.Color(0x192668),
      new THREE.Color(0x577bea),
      new THREE.Color(0x327cf1),
      new THREE.Color(0x38bdff),
    ];

    const facetPassiveColors: THREE.Color[] = [];
    const facetActiveColors: THREE.Color[] = [];
    const tmpColor = new THREE.Color();

    for (let i = 0; i < faceCount; i++) {
      const r = (i * 73 + 19) % 100;
      const idx = r < 8 ? 5 : r < 17 ? 4 : i % 4;
      facetPassiveColors.push(passivePalette[idx]);
      facetActiveColors.push(activePalette[idx]);
      instancedPanels.setColorAt(i, passivePalette[idx]);
    }
    if (instancedPanels.instanceColor) {
      instancedPanels.instanceColor.needsUpdate = true;
    }
    atlasGroup.add(instancedPanels);

    // 2. Precision Edge Lattice Frame
    const frameEdges = new THREE.EdgesGeometry(baseIco, 1);
    const frameMat = new THREE.LineBasicMaterial({
      color: 0x3357c5,
      transparent: true,
      opacity: 0.28,
    });
    const frameLines = new THREE.LineSegments(frameEdges, frameMat);
    frameLines.scale.setScalar(1.015);
    atlasGroup.add(frameLines);

    // 3. Inner Connected Core (counter-rotating geodesic lattice + coral nodes)
    const coreGroup = new THREE.Group();
    atlasGroup.add(coreGroup);

    const coreIco = new THREE.IcosahedronGeometry(0.96, 1);
    const coreEdges = new THREE.EdgesGeometry(coreIco, 1);
    const coreLineMat = new THREE.LineBasicMaterial({
      color: 0x272ac4,
      transparent: true,
      opacity: 0.68,
    });
    const coreLines = new THREE.LineSegments(coreEdges, coreLineMat);
    coreGroup.add(coreLines);

    // Core vertex nodes
    const corePos = coreIco.getAttribute("position");
    const uniqueVerts: THREE.Vector3[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < corePos.count; i++) {
      const vx = corePos.getX(i);
      const vy = corePos.getY(i);
      const vz = corePos.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueVerts.push(new THREE.Vector3(vx, vy, vz));
      }
    }

    const nodeGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x335bea });
    const coreNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueVerts.length);
    const nodeDummy = new THREE.Object3D();
    uniqueVerts.forEach((v, idx) => {
      nodeDummy.position.copy(v);
      nodeDummy.updateMatrix();
      coreNodes.setMatrixAt(idx, nodeDummy.matrix);
    });
    coreGroup.add(coreNodes);

    // Interaction State: Click-and-Drag, Hover Raycast, Click Ripple, Scroll Separation
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(99, 99);
    const hoverWorldPoint = new THREE.Vector3();
    let hasHoverPoint = false;

    const rippleOrigin = new THREE.Vector3(0, 0, 1.75);
    let rippleStart = -10;

    let isDragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let scrollFactor = 0;
    let lastScrollFactor = -1;
    let facetsSettled = false;
    let interactiveBlend = 0;
    let isVisible = true;
    let rafId = 0;
    let introElapsed = 0;
    let lastFrameT = -1;
    const introDuration = 2.6;
    let introDone = prefersReduced;

    if (!prefersReduced) {
      for (let i = 0; i < faceCount; i++) {
        facets[i].currentOffset = facets[i].baseOffset + 1.15;
      }
      atlasGroup.scale.setScalar(1.45);
    }

    const dummy = new THREE.Object3D();
    const worldPosTmp = new THREE.Vector3();

    const onPointerDown = (e: PointerEvent) => {
      if (!interactiveRef.current || !e.isPrimary || e.button !== 0) return;
      const rect = container.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      isDragging = true;
      setDragging(true);
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      prevX = e.clientX;
      prevY = e.clientY;
      velX = 0;
      velY = 0;
      try {
        renderer.domElement.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactiveRef.current) return;
      const rect = container.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      velY = dx * 0.008;
      velX = dy * 0.008;

      atlasGroup.rotation.y += velY;
      atlasGroup.rotation.x += velX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      setDragging(false);

      // If it was a short click (not a drag), trigger a radial ripple across facets
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (dist < 6 && !prefersReduced) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObject(instancedPanels, false);
        if (hits.length > 0) {
          rippleOrigin.copy(hits[0].point);
          atlasGroup.worldToLocal(rippleOrigin);
        } else {
          rippleOrigin.set(0, 0, 2.15);
        }
        rippleStart = performance.now() * 0.001;
      }

      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const onScroll = () => {
      const maxScroll = Math.max(window.innerHeight * 0.9, 1);
      scrollFactor = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const cancelDrag = () => { isDragging = false; setDragging(false); };
    const domEl = renderer.domElement;
    domEl.addEventListener("lostpointercapture", cancelDrag);
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const pW = container.parentElement?.clientWidth || w;
      const pH = container.parentElement?.clientHeight || h;
      const pAspect = pW / Math.max(pH, 1);
      camera.aspect = w / h;
      camera.position.z = (6.7 * (h / Math.max(pH, 1))) / Math.min(1, pAspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const sizeObserver = new ResizeObserver(onResize);
    sizeObserver.observe(container);

    const startLoop = () => {
      if (rafId !== 0 || document.hidden || !isVisible) return;
      rafId = requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !document.hidden) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let firstFrame = true;
    const renderFrame = (nowMs: number) => {
      rafId = 0;
      if (!isVisible || document.hidden) return;

      const t = nowMs * 0.001;
      const frameDt = lastFrameT < 0 ? 0.016 : Math.min(Math.max(t - lastFrameT, 0), 0.033);
      lastFrameT = t;

      if (!isDragging) {
        atlasGroup.rotation.y += velY;
        atlasGroup.rotation.x += velX;
        velX *= 0.94;
        velY *= 0.94;

        if (!prefersReduced) {
          atlasGroup.rotation.y += 0.0024;
          atlasGroup.rotation.x += 0.0007;
        }
      }

      // Smoothly transition between initial exploded intro -> assembled hero, and passive <-> interactive mode
      if (!introDone) {
        introElapsed = Math.min(introElapsed + frameDt, introDuration);
      }
      const introRaw = prefersReduced ? 1 : Math.min(introElapsed / introDuration, 1);
      const introEase = 0.5 - 0.5 * Math.cos(Math.PI * introRaw);
      const explodeFactor = 1 - introEase;
      const fadeIn = prefersReduced ? 1 : Math.min(introElapsed / 0.55, 1);
      const introActive = !introDone;
      if (introRaw >= 1) introDone = true;

      const targetBlend = interactiveRef.current ? 1 : 0;
      const blendDiff = targetBlend - interactiveBlend;
      const blendChanging = Math.abs(blendDiff) > 0.002;
      if (blendChanging || introActive) {
        if (blendChanging) interactiveBlend += blendDiff * 0.1;
        atlasGroup.scale.setScalar(1 + interactiveBlend * 0.16 + explodeFactor * 0.45);
        panelMat.opacity = (0.34 + interactiveBlend * 0.16) * fadeIn;
        frameMat.opacity = 0.34 * fadeIn;
        coreLineMat.opacity = 0.36 * fadeIn;
        panelMat.metalness = 0.12 + interactiveBlend * 0.08;
        panelMat.roughness = 0.28 - interactiveBlend * 0.06;
        panelMat.emissiveIntensity = 0.28 + interactiveBlend * 0.08 + explodeFactor * 0.25;
        hemi.intensity = 1.55 - interactiveBlend * 0.2;
        keyLight.intensity = 2.2 + interactiveBlend * 1.1;
        if (blendChanging) {
          for (let i = 0; i < faceCount; i++) {
            tmpColor.copy(facetPassiveColors[i]).lerp(facetActiveColors[i], interactiveBlend);
            instancedPanels.setColorAt(i, tmpColor);
          }
          if (instancedPanels.instanceColor) {
            instancedPanels.instanceColor.needsUpdate = true;
          }
        }
      }

      // Counter-rotate inner Connected Core & scale inner light with intro + interactive mode
      if (!prefersReduced) {
        coreGroup.rotation.y -= 0.0045;
        coreGroup.rotation.z += 0.002;
      }
      innerLight.intensity = 3.0 + explodeFactor * 2.8 + interactiveBlend * 1.6;

      // Raycast hover point in local space when interactive mode is enabled
      hasHoverPoint = false;
      if (
        interactiveRef.current &&
        !isDragging &&
        Math.abs(pointerNDC.x) <= 1 &&
        Math.abs(pointerNDC.y) <= 1
      ) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObject(instancedPanels, false);
        if (hits.length > 0) {
          hoverWorldPoint.copy(hits[0].point);
          atlasGroup.worldToLocal(hoverWorldPoint);
          hasHoverPoint = true;
        }
      }

      const rippleElapsed = t - rippleStart;
      const rippleActive = rippleElapsed >= 0 && rippleElapsed < 1.8;
      const scrollChanged = Math.abs(scrollFactor - lastScrollFactor) > 0.001;
      lastScrollFactor = scrollFactor;

      // Skip 320-panel matrix math when idle in passive mode and settled
      if (introActive || interactiveRef.current || rippleActive || scrollChanged || !facetsSettled) {
        let anyMoving = false;
        for (let i = 0; i < faceCount; i++) {
          const f = facets[i];
          let targetOffset = f.baseOffset + explodeFactor * 1.15;

          if (hasHoverPoint) {
            const d = f.center.distanceTo(hoverWorldPoint);
            if (d < 1.05) {
              targetOffset += (1 - d / 1.05) * 0.24;
            }
          }

          if (rippleActive) {
            const distToRipple = f.center.distanceTo(rippleOrigin);
            const waveRadius = rippleElapsed * 3.6;
            const band = Math.exp(-Math.pow(distToRipple - waveRadius, 2) * 3.2);
            targetOffset += band * 0.3 * (1 - rippleElapsed / 1.8);
          }

          const diff = targetOffset - f.currentOffset;
          if (Math.abs(diff) > 0.0005) {
            f.currentOffset += diff * 0.14;
            anyMoving = true;
          } else {
            f.currentOffset = targetOffset;
          }

          worldPosTmp.copy(f.center).addScaledVector(f.normal, f.currentOffset);
          dummy.position.copy(worldPosTmp);
          dummy.quaternion.copy(f.quaternion);
          dummy.scale.setScalar(f.scale);
          dummy.updateMatrix();
          instancedPanels.setMatrixAt(i, dummy.matrix);
        }
        facetsSettled = !anyMoving && !hasHoverPoint && !rippleActive;
        instancedPanels.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        onReady(true);
      }
      startLoop();
    };

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      domEl.removeEventListener("lostpointercapture", cancelDrag);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      sizeObserver.disconnect();
      baseIco.dispose();
      instancedPanels.dispose();
      coreNodes.dispose();
      panelGeo.dispose();
      panelMat.dispose();
      frameEdges.dispose();
      frameMat.dispose();
      coreIco.dispose();
      coreEdges.dispose();
      coreLineMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [onReady]);

  return <div ref={containerRef} className="nd-atlas-canvas" style={{touchAction: interactive ? 'none' : 'pan-y', cursor: interactive ? (dragging ? 'grabbing' : 'grab') : 'default', pointerEvents: interactive ? 'auto' : 'none'}} />;
}
