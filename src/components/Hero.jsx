import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { heroData, statusBadge } from '../data/profile';

function useHeroCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let frame = 0;
    let rafId = 0;
    let isVisible = true;

    const renderFrame = () => {
      frame += 1;
      const time = frame * 0.012;
      const gradient = ctx.createRadialGradient(
        width * (0.58 + Math.sin(time * 0.35) * 0.08),
        height * 0.22,
        width * 0.03,
        width * 0.52,
        height * 0.48,
        Math.max(width, height) * 0.9,
      );

      gradient.addColorStop(0, '#173d88');
      gradient.addColorStop(0.28, '#101c3e');
      gradient.addColorStop(0.62, '#090b15');
      gradient.addColorStop(1, '#03050b');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.globalAlpha = 0.16;
      ctx.strokeStyle = '#78a8ff';
      ctx.lineWidth = pixelRatio;
      const gap = 54 * pixelRatio;
      const offset = (time * 34 * pixelRatio) % gap;
      for (let x = -gap; x < width + gap; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x + offset, 0);
        ctx.lineTo(x + offset + height * 0.28, height);
        ctx.stroke();
      }
      for (let y = -gap; y < height + gap; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y + offset * 0.5);
        ctx.lineTo(width, y + offset * 0.5 - width * 0.18);
        ctx.stroke();
      }
      ctx.restore();

      const scale = Math.min(width / (1440 * pixelRatio), 1);
      for (let i = 0; i < 38; i += 1) {
        const angle = i * 1.77 + time * (0.38 + (i % 5) * 0.02);
        const radius = (160 + (i % 9) * 42) * pixelRatio * Math.max(scale, 0.55);
        const x = width * 0.72 + Math.cos(angle) * radius;
        const y = height * 0.42 + Math.sin(angle * 0.74) * radius * 0.46;
        const dot = (1.2 + (i % 4) * 0.7) * pixelRatio;
        ctx.beginPath();
        ctx.fillStyle = i % 6 === 0 ? 'rgba(155, 121, 255, 0.55)' : 'rgba(124, 180, 255, 0.42)';
        ctx.arc(x, y, dot, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.strokeStyle = '#9b79ff';
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.ellipse(
          width * 0.72,
          height * 0.42,
          (260 + i * 95 + Math.sin(time + i) * 10) * pixelRatio * Math.max(scale, 0.5),
          (82 + i * 28) * pixelRatio * Math.max(scale, 0.5),
          -0.22 + i * 0.06,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      ctx.restore();
    };

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor((rect.width || window.innerWidth) * pixelRatio));
      height = Math.max(1, Math.floor((rect.height || window.innerHeight) * pixelRatio));
      canvas.width = width;
      canvas.height = height;
      if (reducedMotion) renderFrame();
    };

    const tick = () => {
      if (!isVisible) return;
      renderFrame();
      rafId = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          if (visible && !isVisible && !reducedMotion) {
            isVisible = true;
            tick();
          } else if (!visible) {
            isVisible = false;
            cancelAnimationFrame(rafId);
          }
        },
        { threshold: 0.02 },
      );
      observer.observe(canvas);
    }

    if (reducedMotion) {
      renderFrame();
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer?.disconnect();
    };
  }, [canvasRef]);
}

export default function Hero() {
  const { t } = useLanguage();
  const canvasRef = useRef(null);
  useHeroCanvas(canvasRef);

  return (
    <section id="hero" className="hero sectionFull">
      <canvas ref={canvasRef} className="heroVideo" aria-hidden="true" />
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
