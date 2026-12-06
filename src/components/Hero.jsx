import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { heroData, statusBadge } from '../data/profile';

const SILK_SPEED = 0.4;
const DOT_SIZE = 0.65;
const DOT_OPACITY = 0.68;

const PALETTE = {
  c1: [0.09, 0.25, 0.68],
  c2: [0.42, 0.66, 1.0],
  c3: [0.62, 0.45, 0.98],
};

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const SILK_FRAGMENT = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_phase;
  uniform float u_grain;
  uniform vec2 u_mouse;
  uniform vec3 u_c1;
  uniform vec3 u_c2;
  uniform vec3 u_c3;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);

    float t = u_phase;
    vec2 delta = p - m;
    float dist = length(delta);
    vec2 pull = -delta * exp(-dist * 2.4) * 0.22;

    vec2 q = vec2(
      fbm(p * 1.45 + pull + vec2(t * 0.7, -t * 0.4)),
      fbm(p * 1.45 + pull + vec2(5.2 - t * 0.5, 1.3 + t * 0.6))
    );

    vec2 r = vec2(
      fbm(p * 1.85 + 2.6 * q + vec2(1.7, 9.2) + 0.35 * t),
      fbm(p * 1.85 + 2.6 * q + vec2(8.3, 2.8) - 0.28 * t)
    );

    float f = fbm(p * 1.35 + 2.2 * r);
    float ridge = pow(clamp(1.0 - abs(q.x - r.y) * 1.9, 0.0, 1.0), 3.2);
    float silkSheen = pow(clamp(f * 1.28, 0.0, 1.0), 2.4);

    vec3 baseObsidian = vec3(0.018, 0.022, 0.044);
    vec3 col = mix(baseObsidian, u_c1 * 0.78, smoothstep(0.18, 0.72, f));
    col = mix(col, u_c3 * 0.80, smoothstep(0.28, 0.92, length(q) * 0.88));
    col += u_c2 * ridge * 0.38;
    col += mix(u_c2, vec3(0.95, 0.97, 1.0), 0.3) * silkSheen * 0.16;

    float rightWeight = smoothstep(-0.35, 0.88, p.x);
    col *= mix(0.48, 0.98, rightWeight);
    col += u_c2 * exp(-dist * 3.6) * 0.14;

    float grain = (hash(gl_FragCoord.xy + fract(u_grain * 13.7)) - 0.5) * 0.022;
    gl_FragColor = vec4(clamp(col + grain, 0.0, 1.0), 1.0);
  }
`;

function smoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function rgbStr(arr, alpha) {
  return `rgba(${Math.round(arr[0] * 255)}, ${Math.round(arr[1] * 255)}, ${Math.round(arr[2] * 255)}, ${alpha})`;
}

function useHeroBackground(sectionRef, glCanvasRef, dotCanvasRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const glCanvas = glCanvasRef.current;
    const dotCanvas = dotCanvasRef.current;
    if (!section || !glCanvas || !dotCanvas) return;

    const dotCtx = dotCanvas.getContext('2d');
    if (!dotCtx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reducedMotion = motionQuery.matches;

    let gl = null;
    let silkProg = null;
    let silkVS = null;
    let silkFS = null;
    let silkLoc = null;
    let quadBuffer = null;
    let fallbackCtx = null;

    const compileShader = (glCtx, type, source) => {
      const shader = glCtx.createShader(type);
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        const msg = glCtx.getShaderInfoLog(shader) || 'Shader compile error';
        glCtx.deleteShader(shader);
        throw new Error(msg);
      }
      return shader;
    };

    try {
      gl = glCanvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        powerPreference: 'high-performance',
      });
      if (gl) {
        silkVS = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        silkFS = compileShader(gl, gl.FRAGMENT_SHADER, SILK_FRAGMENT);
        silkProg = gl.createProgram();
        gl.attachShader(silkProg, silkVS);
        gl.attachShader(silkProg, silkFS);
        gl.linkProgram(silkProg);
        if (!gl.getProgramParameter(silkProg, gl.LINK_STATUS)) {
          throw new Error(gl.getProgramInfoLog(silkProg) || 'Program link error');
        }
        silkLoc = {
          aPos: gl.getAttribLocation(silkProg, 'a_pos'),
          uRes: gl.getUniformLocation(silkProg, 'u_res'),
          uPhase: gl.getUniformLocation(silkProg, 'u_phase'),
          uGrain: gl.getUniformLocation(silkProg, 'u_grain'),
          uMouse: gl.getUniformLocation(silkProg, 'u_mouse'),
          uC1: gl.getUniformLocation(silkProg, 'u_c1'),
          uC2: gl.getUniformLocation(silkProg, 'u_c2'),
          uC3: gl.getUniformLocation(silkProg, 'u_c3'),
        };
        quadBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW,
        );
      }
    } catch {
      gl = null;
      silkProg = null;
    }

    if (!gl || !silkProg) {
      fallbackCtx = glCanvas.getContext('2d');
    }

    let cw = 0;
    let ch = 0;
    let glW = 0;
    let glH = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let silkPhase = reducedMotion ? 0.42 : 0;
    let sweepPhaseTime = reducedMotion ? 0.8 : 0;
    let lastFrameTime = performance.now();

    const pointer = {
      tx: 0.68,
      ty: 0.48,
      x: 0.68,
      y: 0.48,
      lastMoved: 0,
    };

    const drawFallbackSilk = () => {
      if (!fallbackCtx) return;
      const w = glW;
      const h = glH;
      fallbackCtx.fillStyle = '#05060b';
      fallbackCtx.fillRect(0, 0, w, h);

      const g1 = fallbackCtx.createRadialGradient(
        w * 0.72,
        h * 0.38,
        w * 0.04,
        w * 0.64,
        h * 0.48,
        Math.max(w, h) * 0.75,
      );
      g1.addColorStop(0, 'rgba(108, 166, 255, 0.34)');
      g1.addColorStop(0.35, 'rgba(124, 92, 232, 0.22)');
      g1.addColorStop(0.7, 'rgba(18, 34, 88, 0.16)');
      g1.addColorStop(1, 'rgba(5, 6, 11, 0)');
      fallbackCtx.fillStyle = g1;
      fallbackCtx.fillRect(0, 0, w, h);
    };

    const renderMicroDots = (sweepTime) => {
      const w = cw;
      const h = ch;
      dotCtx.clearRect(0, 0, w, h);

      const spacing = 24 * dpr;
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const mx = pointer.x * w;
      const my = (1.0 - pointer.y) * h;
      const spotlightR = 230 * dpr;

      const cursorBloom = dotCtx.createRadialGradient(mx, my, 4 * dpr, mx, my, spotlightR);
      cursorBloom.addColorStop(0, rgbStr(PALETTE.c2, 0.12 * DOT_OPACITY));
      cursorBloom.addColorStop(0.5, rgbStr(PALETTE.c3, 0.05 * DOT_OPACITY));
      cursorBloom.addColorStop(1, 'rgba(0,0,0,0)');
      dotCtx.fillStyle = cursorBloom;
      dotCtx.fillRect(0, 0, w, h);

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const bx = c * spacing;
          const by = r * spacing;

          const dx = bx - mx;
          const dy = by - my;
          const dist = Math.hypot(dx, dy);
          const focus = Math.max(0, 1 - dist / spotlightR);
          const smoothFocus = focus * focus * (3 - 2 * focus);

          const sweepWave = Math.sin((bx * 0.0042 + by * 0.0028) / dpr - sweepTime);
          const sweepGlow = Math.max(0, sweepWave) ** 3.8 * 0.65;

          const repel = smoothFocus * 6.5 * dpr;
          const px = dist > 0.001 ? bx + (dx / dist) * repel : bx;
          const py = dist > 0.001 ? by + (dy / dist) * repel : by;

          const leftBias = 0.52 + 0.48 * smoothstep(0.08, 0.72, bx / w);
          const isCrosshair = r % 5 === 2 && c % 5 === 2;

          const rawAlpha = 0.34 + sweepGlow * 0.48 + smoothFocus * 0.66;
          const alpha = Math.min(0.96, rawAlpha * DOT_OPACITY * leftBias);

          if (isCrosshair) {
            const arm = (2.6 + smoothFocus * 2.4) * dpr;
            dotCtx.strokeStyle =
              smoothFocus > 0.15
                ? `rgba(255, 255, 255, ${Math.min(0.92, alpha + 0.14)})`
                : `rgba(218, 232, 255, ${Math.min(0.76, alpha * 1.15)})`;
            dotCtx.lineWidth = Math.max(0.8, 0.9 * dpr);
            dotCtx.beginPath();
            dotCtx.moveTo(px - arm, py);
            dotCtx.lineTo(px + arm, py);
            dotCtx.moveTo(px, py - arm);
            dotCtx.lineTo(px, py + arm);
            dotCtx.stroke();
          } else {
            const radius = (DOT_SIZE + DOT_SIZE * 0.36 * sweepGlow + DOT_SIZE * 0.88 * smoothFocus) * dpr;
            const boost = Math.min(1, smoothFocus * 0.85 + sweepGlow * 0.4);
            const cr = Math.round(205 + 50 * boost);
            const cg = Math.round(220 + 35 * boost);
            const cb = Math.round(248 + 7 * boost);
            dotCtx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
            dotCtx.beginPath();
            dotCtx.arc(px, py, radius, 0, Math.PI * 2);
            dotCtx.fill();
          }
        }
      }
    };

    const renderFrame = (now) => {
      if (gl && silkProg) {
        gl.useProgram(silkProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
        gl.enableVertexAttribArray(silkLoc.aPos);
        gl.vertexAttribPointer(silkLoc.aPos, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(silkLoc.uRes, glW, glH);
        gl.uniform1f(silkLoc.uPhase, silkPhase);
        gl.uniform1f(silkLoc.uGrain, now * 0.001);
        gl.uniform2f(silkLoc.uMouse, pointer.x, pointer.y);
        gl.uniform3f(silkLoc.uC1, PALETTE.c1[0], PALETTE.c1[1], PALETTE.c1[2]);
        gl.uniform3f(silkLoc.uC2, PALETTE.c2[0], PALETTE.c2[1], PALETTE.c2[2]);
        gl.uniform3f(silkLoc.uC3, PALETTE.c3[0], PALETTE.c3[1], PALETTE.c3[2]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        drawFallbackSilk();
      }

      renderMicroDots(sweepPhaseTime);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const glDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = section.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width || window.innerWidth));
      const h = Math.max(1, Math.floor(rect.height || window.innerHeight));

      cw = Math.floor(w * dpr);
      ch = Math.floor(h * dpr);
      glW = Math.floor(w * glDpr);
      glH = Math.floor(h * glDpr);

      dotCanvas.width = cw;
      dotCanvas.height = ch;
      glCanvas.width = glW;
      glCanvas.height = glH;
      if (gl) gl.viewport(0, 0, glW, glH);

      if (reducedMotion) {
        renderFrame(performance.now());
      }
    };

    const tick = (now) => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastFrameTime) * 0.001, 0.05);
      lastFrameTime = now;

      silkPhase += dt * 0.16 * SILK_SPEED;
      sweepPhaseTime += dt * (0.45 + 0.55 * SILK_SPEED);

      const idleSec = (now - pointer.lastMoved) * 0.001;
      if (idleSec > 3.0 || pointer.lastMoved === 0) {
        pointer.tx = 0.67 + Math.sin(silkPhase * 1.8) * 0.08;
        pointer.ty = 0.49 + Math.cos(silkPhase * 1.4) * 0.07;
      }

      pointer.x += (pointer.tx - pointer.x) * 0.065;
      pointer.y += (pointer.ty - pointer.y) * 0.065;

      renderFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const startLoopIfReady = () => {
      if (reducedMotion || rafId !== 0 || !isVisible || !isTabVisible) return;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const updatePointer = (clientX, clientY) => {
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      pointer.ty = Math.min(1, Math.max(0, 1.0 - (clientY - rect.top) / rect.height));
      pointer.lastMoved = performance.now();
    };

    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoopIfReady();
      } else {
        stopLoop();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          isVisible = visible;
          if (visible) {
            startLoopIfReady();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.02 },
      );
      observer.observe(section);
    }

    if (reducedMotion) {
      renderFrame(performance.now());
    } else {
      startLoopIfReady();
    }

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      if (gl) {
        if (quadBuffer) gl.deleteBuffer(quadBuffer);
        if (silkProg) gl.deleteProgram(silkProg);
        if (silkVS) gl.deleteShader(silkVS);
        if (silkFS) gl.deleteShader(silkFS);
      }
    };
  }, [sectionRef, glCanvasRef, dotCanvasRef]);
}

export default function Hero() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const glCanvasRef = useRef(null);
  const dotCanvasRef = useRef(null);

  useHeroBackground(sectionRef, glCanvasRef, dotCanvasRef);

  return (
    <section ref={sectionRef} id="hero" className="hero sectionFull">
      <canvas ref={glCanvasRef} className="heroVideo" aria-hidden="true" />
      <canvas ref={dotCanvasRef} className="heroDotLayer" aria-hidden="true" />
      <div className="heroOverlay" />
      <div className="heroInner shell">
        <div className="statusBadgeWrap">
          <span className="statusBadge">
            <span className="statusPulse" aria-hidden="true" />
            <span>{t(statusBadge.text)}</span>
          </span>
        </div>
        <p className="eyebrow">{t(heroData.eyebrow)}</p>
        <h1>{t(heroData.title)}</h1>
        <p className="heroLead">{t(heroData.lead)}</p>
        <div className="heroActions">
          <a className="primaryButton" href="#projects">
            {t(heroData.primaryCta)}
          </a>
          <a className="ghostButton" href="#lab">
            {t(heroData.secondaryCta)}
          </a>
        </div>
      </div>
      <div className="heroMeta shell" aria-label={t(heroData.metaAriaLabel)}>
        {heroData.pillars.map((pillar) => (
          <span key={pillar}>{pillar}</span>
        ))}
      </div>
    </section>
  );
}
