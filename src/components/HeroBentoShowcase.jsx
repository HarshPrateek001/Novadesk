import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Exact Three.js isometric 3D Hero showcase (Dashboard / Mobile / Automation Flow)
 * ported from hero-3d.html with full React lifecycle cleanup.
 */
export default function HeroBentoShowcase() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof window === 'undefined') return undefined;

    let rafId = 0;
    let resizeObs = null;
    let renderer = null;
    const textures = [];
    const shadowCache = {};

    const C = {
      surface: '#f7f8fc',
      side: '#f1f2f9',
      border: '#d9ddf1',
      line: '#e4e7f4',
      sk: '#dfe2ee',
      skD: '#c9cee3',
      navy: '#1f2680',
      navy2: '#2d35b0',
      blue: '#3d44d8',
      text: '#5d6384',
      white: '#ffffff',
    };
    const FONT = 'Inter, "Segoe UI", system-ui, sans-serif';

    const rr = (c, x, y, w, h, r) => {
      c.beginPath();
      if (typeof c.roundRect === 'function') {
        c.roundRect(x, y, w, h, r);
      } else {
        c.rect(x, y, w, h);
      }
    };
    const bar = (c, x, y, w, h, col) => {
      c.fillStyle = col;
      rr(c, x, y, w, h, h / 2);
      c.fill();
    };
    const circ = (c, x, y, r, col) => {
      c.fillStyle = col;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
    };
    const card = (c, x, y, w, h, r = 22, fill = C.white, stroke = C.line) => {
      rr(c, x, y, w, h, r);
      c.fillStyle = fill;
      c.fill();
      c.lineWidth = 2;
      c.strokeStyle = stroke;
      c.stroke();
    };

    const isMobileViewport = window.innerWidth <= 768;
    const texScale = isMobileViewport ? 0.55 : 1;

    function makeTex(w, h, draw) {
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(w * texScale));
      cv.height = Math.max(1, Math.round(h * texScale));
      const c = cv.getContext('2d');
      if (texScale !== 1) c.scale(texScale, texScale);
      draw(c, w, h);
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = isMobileViewport ? 4 : 8;
      t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      textures.push(t);
      return t;
    }

    function shadowTex(w, h, r, blur, alpha) {
      const key = [w, h, r, blur, alpha].join('_');
      if (shadowCache[key]) return shadowCache[key];
      const pad = blur * 2.2;
      const OFF = 4000;
      const t = makeTex(Math.round(w + pad * 2), Math.round(h + pad * 2), (c) => {
        c.shadowColor = `rgba(58,68,150,${alpha})`;
        c.shadowBlur = blur;
        c.shadowOffsetX = OFF;
        rr(c, pad - OFF, pad, w, h, r);
        c.fillStyle = '#000';
        c.fill();
      });
      shadowCache[key] = t;
      return t;
    }

    function flatPlane(w, h, map, y = 0, opts = {}) {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false, ...opts })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
      return m;
    }

    function drawDashboard(c, W, H) {
      rr(c, 3, 3, W - 6, H - 6, 36);
      c.fillStyle = C.surface;
      c.fill();
      c.save();
      rr(c, 3, 3, W - 6, H - 6, 36);
      c.clip();

      c.fillStyle = C.side;
      c.fillRect(0, 0, 270, H);
      c.fillStyle = C.line;
      c.fillRect(270, 0, 2, H);

      c.fillStyle = C.navy;
      rr(c, 34, 30, 42, 42, 11);
      c.fill();
      c.fillStyle = '#fff';
      c.beginPath();
      c.moveTo(46, 42);
      c.lineTo(62, 42);
      c.lineTo(46, 60);
      c.closePath();
      c.fill();
      c.fillStyle = C.blue;
      c.beginPath();
      c.moveTo(62, 42);
      c.lineTo(62, 60);
      c.lineTo(50, 60);
      c.closePath();
      c.fill();

      rr(c, 28, 128, 214, 58, 14);
      c.fillStyle = '#e3e6f4';
      c.fill();
      circ(c, 62, 157, 13, '#b9c0da');
      bar(c, 92, 150, 110, 14, '#b9c0da');
      [226, 296, 366, 436].forEach((y, i) => {
        circ(c, 62, y + 11, 12, C.skD);
        bar(c, 92, y + 4, [100, 85, 95, 70][i], 14, C.sk);
      });

      c.fillStyle = C.line;
      c.fillRect(272, 100, W, 2);
      rr(c, 302, 26, 390, 50, 25);
      c.fillStyle = '#fff';
      c.fill();
      c.lineWidth = 2;
      c.strokeStyle = C.line;
      c.stroke();
      c.strokeStyle = C.skD;
      c.lineWidth = 4;
      c.beginPath();
      c.arc(334, 50, 9, 0, 7);
      c.stroke();
      c.beginPath();
      c.moveTo(341, 57);
      c.lineTo(349, 65);
      c.stroke();
      bar(c, 366, 45, 140, 10, C.sk);
      circ(c, 1100, 52, 11, '#dbdeee');
      circ(c, 1146, 52, 11, '#dbdeee');
      circ(c, 1200, 56, 22, '#d5d9ec');

      card(c, 302, 130, 330, 160);
      bar(c, 330, 160, 110, 16, C.skD);
      bar(c, 330, 196, 220, 12, C.sk);
      bar(c, 330, 224, 160, 12, C.sk);
      card(c, 652, 130, 330, 160);
      bar(c, 680, 160, 150, 16, C.skD);
      bar(c, 680, 196, 220, 12, C.sk);
      bar(c, 680, 224, 120, 12, C.sk);

      card(c, 1002, 134, 252, 150);
      const skin = ['#c88a62', '#8e5b3c', '#d8a37b', '#6c4531'];
      const hair = ['#2b2220', '#1c1613', '#3a2a22', '#15110f'];
      skin.forEach((s, i) => {
        const x = 1050 + i * 54;
        const y = 212;
        c.save();
        c.beginPath();
        c.arc(x, y, 31, 0, 7);
        c.clip();
        c.fillStyle = ['#cfd6ec', '#c5cde6', '#d6dcf0', '#bfc7e2'][i];
        c.fillRect(x - 40, y - 40, 80, 80);
        c.fillStyle = '#2d3556';
        c.beginPath();
        c.ellipse(x, y + 34, 30, 20, 0, 0, 7);
        c.fill();
        circ(c, x, y - 2, 15, s);
        c.fillStyle = hair[i];
        c.beginPath();
        c.arc(x, y - 6, 16, Math.PI, 0);
        c.fill();
        c.restore();
        c.lineWidth = 5;
        c.strokeStyle = '#fff';
        c.beginPath();
        c.arc(x, y, 31, 0, 7);
        c.stroke();
      });

      card(c, 302, 322, 560, 520, 26);
      bar(c, 336, 352, 92, 18, C.skD);
      bar(c, 452, 352, 84, 18, C.sk);
      c.fillStyle = C.navy;
      c.fillRect(336, 382, 92, 4);
      c.fillStyle = C.line;
      c.fillRect(302, 392, 560, 2);
      c.fillStyle = '#9aa1bd';
      c.font = `500 24px ${FONT}`;
      c.textBaseline = 'middle';
      c.fillText('Name', 338, 432);
      for (let i = 0; i < 6; i++) {
        const y = 490 + i * 56;
        circ(c, 346, y, 9, C.skD);
        bar(c, 372, y - 7, [200, 180, 220, 170, 200, 190][i], 14, C.sk);
        bar(c, 690, y - 6, 56, 12, C.sk);
        bar(c, 768, y - 6, 64, 12, C.skD);
        if (i < 5) {
          c.fillStyle = '#eef0f8';
          c.fillRect(330, y + 28, 504, 2);
        }
      }

      card(c, 882, 322, 372, 306, 26);
      bar(c, 912, 352, 90, 14, C.skD);
      bar(c, 912, 380, 150, 12, C.sk);
      const pts = [
        [0, 0.88],
        [0.12, 0.74],
        [0.24, 0.8],
        [0.36, 0.55],
        [0.5, 0.6],
        [0.64, 0.4],
        [0.8, 0.36],
        [1, 0.1],
      ];
      const cx = 914;
      const cy = 430;
      const cw = 312;
      const ch = 170;
      const P = pts.map(([a, b]) => [cx + a * cw, cy + b * ch]);
      const path = () => {
        c.beginPath();
        c.moveTo(...P[0]);
        for (let i = 1; i < P.length - 1; i++) {
          const m = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2];
          c.quadraticCurveTo(...P[i], ...m);
        }
        c.lineTo(...P[P.length - 1]);
      };
      path();
      c.lineTo(cx + cw, cy + ch);
      c.lineTo(cx, cy + ch);
      c.closePath();
      const g = c.createLinearGradient(0, cy, 0, cy + ch);
      g.addColorStop(0, 'rgba(61,68,216,.20)');
      g.addColorStop(1, 'rgba(61,68,216,0)');
      c.fillStyle = g;
      c.fill();
      path();
      c.strokeStyle = C.blue;
      c.lineWidth = 6;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.stroke();
      const e = P[P.length - 1];
      circ(c, e[0] - 2, e[1], 18, 'rgba(61,68,216,.18)');
      circ(c, e[0] - 2, e[1], 10, '#fff');
      c.lineWidth = 5;
      c.strokeStyle = C.blue;
      c.beginPath();
      c.arc(e[0] - 2, e[1], 10, 0, 7);
      c.stroke();

      const stat = (x, big, small) => {
        card(c, x, 656, 178, 186, 22);
        c.fillStyle = '#161c63';
        c.font = `800 46px ${FONT}`;
        c.textBaseline = 'alphabetic';
        c.fillText(big, x + 20, 748);
        c.fillStyle = '#9aa1bd';
        c.font = `500 24px ${FONT}`;
        c.fillText(small, x + 22, 790);
      };
      stat(882, '99.9%', 'Uptime');
      stat(1076, '+42%', 'efficiency');
      c.restore();
      rr(c, 3, 3, W - 6, H - 6, 36);
      c.lineWidth = 5;
      c.strokeStyle = C.border;
      c.stroke();
    }

    function drawMobile(c, W, H) {
      rr(c, 3, 3, W - 6, H - 6, 50);
      c.fillStyle = C.surface;
      c.fill();
      c.save();
      rr(c, 3, 3, W - 6, H - 6, 50);
      c.clip();

      c.fillStyle = C.skD;
      [44, 56, 68].forEach((y) => {
        rr(c, 40, y, 30, 5, 3);
        c.fill();
      });
      circ(c, 352, 60, 15, C.navy);
      bar(c, 40, 122, 150, 16, C.skD);

      card(c, 40, 170, 150, 150, 24);
      rr(c, 60, 190, 62, 50, 14);
      c.fillStyle = C.navy;
      c.fill();
      c.fillStyle = 'rgba(255,255,255,.35)';
      rr(c, 70, 202, 24, 8, 4);
      c.fill();
      bar(c, 60, 262, 92, 12, C.sk);
      bar(c, 60, 286, 64, 12, C.sk);

      card(c, 210, 170, 200, 150, 24);
      rr(c, 230, 190, 62, 50, 14);
      c.fillStyle = C.navy2;
      c.fill();
      bar(c, 230, 262, 100, 12, C.sk);
      bar(c, 230, 286, 70, 12, C.sk);

      bar(c, 40, 360, 110, 14, C.skD);

      card(c, 40, 394, 320, 200, 24);
      [0, 1].forEach((i) => {
        const y = 420 + i * 82;
        rr(c, 62, y, 54, 54, 14);
        c.fillStyle = '#e8ebf6';
        c.fill();
        bar(c, 132, y + 8, 150, 14, C.skD);
        bar(c, 132, y + 32, 110, 12, C.sk);
      });

      const g = c.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, '#181d6c');
      g.addColorStop(1, '#2a31a6');
      rr(c, 40, 722, 320, 74, 24);
      c.fillStyle = g;
      c.fill();

      c.restore();
      rr(c, 3, 3, W - 6, H - 6, 50);
      c.lineWidth = 5;
      c.strokeStyle = C.border;
      c.stroke();
    }

    function drawFlowPanel(c, W, H) {
      rr(c, 3, 3, W - 6, H - 6, 40);
      c.fillStyle = C.surface;
      c.fill();
      rr(c, 3, 3, W - 6, H - 6, 40);
      c.lineWidth = 5;
      c.strokeStyle = C.border;
      c.stroke();
    }

    function drawSearchBar(c, W, H) {
      card(c, 3, 3, W - 6, H - 6, H / 2.4, C.white, '#e1e4f3');
      c.strokeStyle = C.blue;
      c.lineWidth = 5;
      c.lineJoin = 'round';
      rr(c, 38, 42, 38, 32, 9);
      c.stroke();
      c.beginPath();
      c.moveTo(48, 74);
      c.lineTo(46, 88);
      c.lineTo(60, 74);
      c.stroke();
      bar(c, 100, 52, 230, 13, C.skD);
      bar(c, 100, 80, 160, 12, C.sk);

      c.strokeStyle = C.navy;
      c.lineWidth = 5;
      c.lineCap = 'round';
      rr(c, W - 92, 40, 18, 34, 9);
      c.stroke();
      c.beginPath();
      c.arc(W - 83, 70, 16, 0.1 * Math.PI, 0.9 * Math.PI);
      c.stroke();
      c.beginPath();
      c.moveTo(W - 83, 86);
      c.lineTo(W - 83, 96);
      c.stroke();
    }

    function drawNode(title, lines) {
      return (c, W, H) => {
        card(c, 3, 3, W - 6, H - 6, 34, C.white, '#e1e4f3');
        c.lineWidth = 5;
        c.strokeStyle = C.blue;
        c.beginPath();
        c.arc(54, 56, 17, 0, 7);
        c.stroke();
        circ(c, 54, 56, 6, C.blue);
        c.fillStyle = '#1b2160';
        c.font = `700 31px ${FONT}`;
        c.textBaseline = 'middle';
        c.fillText(title, 92, 58);
        lines.forEach((w, i) => bar(c, 40, 106 + i * 30, w, 13, i ? C.sk : C.skD));
      };
    }

    function drawChip(txt) {
      return (c, W, H) => {
        card(c, 3, 3, W - 6, H - 6, (H - 6) / 2, C.white, '#e1e4f3');
        c.fillStyle = '#656b8c';
        c.font = `500 25px ${FONT}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(txt, W / 2, H / 2 + 1);
      };
    }

    function glowTex() {
      return makeTex(128, 128, (c) => {
        const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, 'rgba(80,88,255,.55)');
        g.addColorStop(0.4, 'rgba(80,88,255,.22)');
        g.addColorStop(1, 'rgba(80,88,255,0)');
        c.fillStyle = g;
        c.fillRect(0, 0, 128, 128);
      });
    }

    try {
      host.innerHTML = '';
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.add(new THREE.AmbientLight(0xffffff, 1.05));
      const sun = new THREE.DirectionalLight(0xffffff, 0.55);
      sun.position.set(-4, 8, 3);
      scene.add(sun);

      const THETA = THREE.MathUtils.degToRad(15.4);
      const PHI = THREE.MathUtils.degToRad(43.6);
      const TARGET = new THREE.Vector3(0.41, 0, 1.32);
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
      camera.position
        .copy(TARGET)
        .add(new THREE.Vector3(Math.cos(PHI) * Math.sin(THETA), Math.sin(PHI), Math.cos(PHI) * Math.cos(THETA)).multiplyScalar(20));
      camera.lookAt(TARGET);

      const pivot = new THREE.Group();
      pivot.position.copy(TARGET);
      scene.add(pivot);
      const root = new THREE.Group();
      root.position.copy(TARGET).multiplyScalar(-1);
      pivot.add(root);

      function slabGeo(w, h, d, r) {
        const s = new THREE.Shape();
        s.moveTo(-w / 2 + r, -h / 2);
        s.lineTo(w / 2 - r, -h / 2);
        s.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0, false);
        s.lineTo(w / 2, h / 2 - r);
        s.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2, false);
        s.lineTo(-w / 2 + r, h / 2);
        s.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI, false);
        s.lineTo(-w / 2, -h / 2 + r);
        s.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5, false);
        return new THREE.ExtrudeGeometry(s, {
          depth: d,
          bevelEnabled: true,
          bevelThickness: 0.012,
          bevelSize: 0.012,
          bevelSegments: 3,
          curveSegments: 18,
        });
      }

      const D = 0.06;
      const TOP = D + 0.014;

      const panels = [];
      function makePanel({ id, w, h, r, tex, pos }) {
        const g = new THREE.Group();
        g.position.set(pos[0], 0, pos[2]);
        const sh = flatPlane(w + 0.9, h + 0.9, shadowTex(w * 320, h * 320, r * 320, 70, 0.3), -0.05);
        sh.position.x = 0.06;
        sh.position.z = 0.08;
        g.add(sh);

        const slab = new THREE.Mesh(
          slabGeo(w, h, D, r),
          new THREE.MeshStandardMaterial({ color: 0xe9ecf8, roughness: 0.8, metalness: 0 })
        );
        slab.rotation.x = -Math.PI / 2;
        slab.userData.panelId = id;
        g.add(slab);

        const uiPlane = flatPlane(w + 0.024, h + 0.024, tex, TOP, {});
        uiPlane.userData.panelId = id;
        g.add(uiPlane);

        const top = new THREE.Group();
        top.position.y = TOP;
        g.add(top);
        root.add(g);

        const panelEntry = { id, group: g, sh, top, hitMeshes: [slab, uiPlane], hoverVal: 0, hoverTarget: 0 };
        panels.push(panelEntry);
        return panelEntry;
      }

      const floaters = [];
      function floatCard(parent, { panelId, order = 0, w, h, u, v, y = 0.16, px = 500, r = 0.07, draw }) {
        const tex = makeTex(Math.round(w * px), Math.round(h * px), draw);
        const m = flatPlane(w, h, tex, y);
        m.position.x = u;
        m.position.z = v;
        m.renderOrder = 4;
        m.userData.panelId = panelId;
        const sh = flatPlane(w + 0.5, h + 0.5, shadowTex(w * px * 0.7, h * px * 0.7, r * px * 0.7, 40, 0.26), 0.006);
        sh.position.set(u + 0.05, 0.006, v + 0.09);
        sh.renderOrder = 1;
        parent.add(sh, m);
        floaters.push({ m, sh, y, ph: Math.random() * 6, panelId, order });
        return m;
      }

      // 1) Dashboard
      makePanel({ id: 'dashboard', w: 3.2, h: 2.25, r: 0.09, pos: [0, 0, 0], tex: makeTex(1280, 900, drawDashboard) });

      // 2) Mobile preview
      const mobile = makePanel({ id: 'mobile', w: 1.0, h: 2.1, r: 0.12, pos: [-0.63, 0, 2.7], tex: makeTex(400, 840, drawMobile) });
      floatCard(mobile.top, { panelId: 'mobile', order: 1, w: 1.15, h: 0.3, u: -0.12, v: 0.5, y: 0.2, draw: drawSearchBar });

      // 3) Automation / inference flow
      const flow = makePanel({ id: 'flow', w: 2.0, h: 2.25, r: 0.1, pos: [1.4, 0, 2.7], tex: makeTex(800, 900, drawFlowPanel) });
      const flowCircuit = new THREE.Group();
      flow.top.add(flowCircuit);

      const NW = 1.1;
      const NH = 0.42;
      const nodes = [
        { t: 'Inference Node', u: -0.3, v: -0.62, l: [300, 210] },
        { t: 'Vector DB', u: 0.0, v: 0.05, l: [300] },
        { t: 'Output Layer', u: 0.3, v: 0.72, l: [300] },
      ];
      nodes.forEach((n, idx) =>
        floatCard(flow.top, { panelId: 'flow', order: idx + 1, w: NW, h: NH, u: n.u, v: n.v, y: 0.16, draw: drawNode(n.t, n.l) })
      );
      floatCard(flow.top, { panelId: 'flow', order: 0.5, w: 0.62, h: 0.2, u: 0.64, v: -0.93, y: 0.12, px: 500, r: 0.1, draw: drawChip('Latency: 14ms') });
      floatCard(flow.top, { panelId: 'flow', order: 2.5, w: 0.62, h: 0.2, u: -0.52, v: 0.98, y: 0.12, px: 500, r: 0.1, draw: drawChip('Latency: 28ms') });

      function roundedPath(points, r = 0.09, seg = 10) {
        const out = [points[0].clone()];
        for (let i = 1; i < points.length - 1; i++) {
          const p = points[i];
          const a = points[i - 1];
          const b = points[i + 1];
          const d1 = p.clone().sub(a).normalize();
          const d2 = b.clone().sub(p).normalize();
          const s = p.clone().sub(d1.clone().multiplyScalar(r));
          const e = p.clone().add(d2.clone().multiplyScalar(r));
          for (let k = 0; k <= seg; k++) {
            const t = k / seg;
            const q1 = s.clone().lerp(p, t);
            const q2 = p.clone().lerp(e, t);
            out.push(q1.lerp(q2, t));
          }
        }
        out.push(points[points.length - 1].clone());
        return out;
      }

      const V = (u, v) => new THREE.Vector3(u, 0, v);
      const paths = [
        [V(0.25, -0.62), V(0.52, -0.62), V(0.52, -0.3), V(-0.72, -0.3), V(-0.72, 0.05), V(-0.55, 0.05)],
        [V(0.55, 0.05), V(0.88, 0.05), V(0.88, 0.4), V(-0.4, 0.4), V(-0.4, 0.72), V(-0.25, 0.72)],
      ];
      const lineMat = new THREE.MeshBasicMaterial({ color: 0x3a41d6, toneMapped: false });
      const glow = glowTex();
      const curves = [];
      paths.forEach((p) => {
        const pts = roundedPath(p);
        const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
        curves.push(curve);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, pts.length * 2, 0.014, 8, false), lineMat);
        tube.position.y = 0.152;
        tube.renderOrder = 2;
        flowCircuit.add(tube);

        [p[0], p[p.length - 1]].forEach((e) => {
          const halo = flatPlane(0.22, 0.22, glow, 0.154, { blending: THREE.AdditiveBlending });
          halo.position.set(e.x, 0.154, e.z);
          halo.renderOrder = 2;
          const dot = new THREE.Mesh(
            new THREE.CircleGeometry(0.04, 32),
            new THREE.MeshBasicMaterial({ color: 0x2b32c8, toneMapped: false })
          );
          dot.rotation.x = -Math.PI / 2;
          dot.position.set(e.x, 0.156, e.z);
          dot.renderOrder = 3;
          const core = new THREE.Mesh(
            new THREE.CircleGeometry(0.018, 24),
            new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })
          );
          core.rotation.x = -Math.PI / 2;
          core.position.set(e.x, 0.158, e.z);
          core.renderOrder = 3;
          flowCircuit.add(halo, dot, core);
        });
      });

      const pulses = [];
      curves.forEach((cv, i) =>
        [0, 0.5].forEach((off) => {
          const g = new THREE.Group();
          const h = flatPlane(0.2, 0.2, glow, 0.162, { blending: THREE.AdditiveBlending });
          h.renderOrder = 3;
          const d = new THREE.Mesh(
            new THREE.CircleGeometry(0.032, 24),
            new THREE.MeshBasicMaterial({ color: 0x6a70ff, toneMapped: false })
          );
          d.rotation.x = -Math.PI / 2;
          d.position.y = 0.164;
          d.renderOrder = 3;
          g.add(h, d);
          flowCircuit.add(g);
          pulses.push({ g, cv, off, sp: 0.09 + i * 0.015 });
        })
      );

      function resize() {
        const w = host.clientWidth || 680;
        const h = host.clientHeight || w;
        renderer.setSize(w, h, false);
        const aspect = w / h;
        const viewH = Math.max(4.42, 4.0 / aspect);
        camera.left = (-viewH * aspect) / 2;
        camera.right = (viewH * aspect) / 2;
        camera.top = viewH / 2;
        camera.bottom = -viewH / 2;
        camera.updateProjectionMatrix();
      }
      resizeObs = new ResizeObserver(resize);
      resizeObs.observe(host);
      resize();

      let hoveredId = null;
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2(-99, -99);
      const allHitTargets = panels.flatMap((p) => p.hitMeshes);

      const onPointerMove = (e) => {
        const rect = host.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(allHitTargets, false);
          hoveredId = hits.length > 0 ? hits[0].object.userData.panelId : null;
        } else {
          hoveredId = null;
        }
        host.style.cursor = hoveredId ? 'pointer' : 'default';
        panels.forEach((p) => {
          p.hoverTarget = p.id === hoveredId ? 1 : 0;
        });
      };
      const onPointerLeave = () => {
        hoveredId = null;
        host.style.cursor = 'default';
        panels.forEach((p) => {
          p.hoverTarget = 0;
        });
      };
      host.addEventListener('pointermove', onPointerMove);
      host.addEventListener('pointerleave', onPointerLeave);

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const clock = new THREE.Clock();
      let prevTime = 0;
      let pulseClock = 0;
      let isInView = true;

      const loop = () => {
        if (!isInView) {
          rafId = 0;
          return;
        }
        rafId = window.requestAnimationFrame(loop);
        const t = clock.getElapsedTime();
        const dt = Math.min(t - prevTime, 0.05);
        prevTime = t;

        if (!reduce) {
          const hoverMap = {};
          panels.forEach((p, i) => {
            p.hoverVal += (p.hoverTarget - p.hoverVal) * 0.11;
            hoverMap[p.id] = p.hoverVal;

            const wave = Math.sin(t * 0.8 + i * 1.7) * 0.03;
            p.group.position.y = wave + p.hoverVal * 0.28;
            const sc = 1 + p.hoverVal * 0.045;
            p.group.scale.set(sc, sc, sc);
            p.group.rotation.x = -p.hoverVal * 0.035;
            p.group.rotation.z = p.hoverVal * 0.022;

            // Shadow responds dynamically as the panel levitates higher
            const shScale = 1 + p.hoverVal * 0.16;
            p.sh.scale.set(shScale, shScale, 1);
            p.sh.position.y = -0.05 - p.hoverVal * 0.22;
            p.sh.material.opacity = 1 - p.hoverVal * 0.38;
          });

          const flowHover = hoverMap.flow || 0;
          const flowBob = Math.sin(t * 1.2) * 0.008;
          const flowLayerLift = flowHover * 0.18;
          flowCircuit.position.y = flowBob + flowLayerLift;

          floaters.forEach((f) => {
            const pHover = hoverMap[f.panelId] || 0;
            const extraLift = f.panelId === 'flow' ? flowLayerLift : pHover * 0.12;
            const bob = f.panelId === 'flow' ? flowBob : Math.sin(t * 1.2 + f.ph) * 0.012;
            f.m.position.y = f.y + bob + extraLift;
            if (f.panelId === 'flow') {
              const fs = 1 + pHover * 0.06;
              f.sh.scale.set(fs, fs, 1);
            }
            f.sh.material.opacity = 1 - pHover * 0.34;
          });

          const flowBoost = 1 + flowHover * 1.35;
          pulseClock += dt * flowBoost;
          pulses.forEach((p) => {
            const u = (pulseClock * p.sp + p.off) % 1;
            const pt = p.cv.getPointAt(u);
            p.g.position.set(pt.x, 0, pt.z);
            const ps = 1 + (hoverMap.flow || 0) * 0.35;
            p.g.scale.set(ps, 1, ps);
          });
        }
        renderer.render(scene, camera);
      };
      loop();

      let visObs;
      if (typeof IntersectionObserver !== 'undefined') {
        visObs = new IntersectionObserver(
          (entries) => {
            const visible = Boolean(entries[0]?.isIntersecting);
            isInView = visible;
            if (visible && !rafId) {
              clock.getDelta();
              loop();
            } else if (!visible && rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = 0;
            }
          },
          { threshold: 0.01 }
        );
        visObs.observe(host);
      }

      return () => {
        if (visObs) visObs.disconnect();
        if (rafId) window.cancelAnimationFrame(rafId);
        host.removeEventListener('pointermove', onPointerMove);
        host.removeEventListener('pointerleave', onPointerLeave);
        if (resizeObs) resizeObs.disconnect();
        textures.forEach((t) => t.dispose());
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div className="nd-hero-bento-stage" aria-hidden="true">
      <div ref={hostRef} id="hero3d" className="nd-hero-3d-wrap" />
    </div>
  );
}
