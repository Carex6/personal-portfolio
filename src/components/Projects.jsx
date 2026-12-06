import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { projects, projectsUi } from '../data/projects';

export function ProjectVisual({ className, coverImage, alt }) {
  if (coverImage) {
    return (
      <div className={`projectVisual ${className || ''} hasImage`}>
        <img src={coverImage} alt={alt || ''} loading="lazy" />
      </div>
    );
  }

  return (
    <div className={`projectVisual ${className || ''}`} aria-hidden="true">
      <div className="visualTopbar">
        <span />
        <span />
        <span />
      </div>
      <div className="visualLayout">
        <div className="visualSidebar">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="visualMain">
          <b />
          <em />
          <div className="visualChart">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onOpenProject, unlockedIds }) {
  const { t } = useLanguage();
  const [activeProject, setActiveProject] = useState(0);
  const [slideWidth, setSlideWidth] = useState(920);
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const slideRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const metricsRef = useRef({ slideWidth: 920, gap: 24 });
  const touchStartXRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const applyHorizontalScroll = () => {
      rafId = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const maxIndex = Math.max(projects.length - 1, 0);
      const continuousIndex = progress * maxIndex;

      const { slideWidth: currentWidth, gap } = metricsRef.current;
      const stride = currentWidth + gap;
      const translateX = -(continuousIndex * stride + currentWidth / 2);

      track.style.transform = `translate3d(${translateX}px, 0, 0)`;

      if (progressFillRef.current) {
        const minFill = projects.length > 0 ? 1 / projects.length : 1;
        const fillScale = minFill + progress * (1 - minFill);
        progressFillRef.current.style.transform = `scaleX(${fillScale})`;
      }

      slideRefs.current.forEach((slideEl, idx) => {
        if (!slideEl) return;
        const offset = idx - continuousIndex;
        slideEl.style.setProperty('--offset', offset.toFixed(4));
        slideEl.style.setProperty('--abs-offset', Math.abs(offset).toFixed(4));
      });

      const roundedIndex = Math.min(maxIndex, Math.round(continuousIndex));
      if (roundedIndex !== activeIndexRef.current) {
        activeIndexRef.current = roundedIndex;
        setActiveProject(roundedIndex);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(applyHorizontalScroll);
      }
    };

    const updateLayout = () => {
      const viewportWidth = viewportRef.current?.clientWidth || window.innerWidth;
      const isNarrow = window.innerWidth <= 768;
      const gap = isNarrow ? 14 : 24;
      const nextWidth = isNarrow
        ? Math.max(260, Math.floor(viewportWidth - 28))
        : Math.min(920, Math.max(520, Math.floor(viewportWidth - 140)));

      metricsRef.current = { slideWidth: nextWidth, gap };
      setSlideWidth(nextWidth);
      scheduleUpdate();
    };

    updateLayout();
    applyHorizontalScroll();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', updateLayout);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', updateLayout);
    };
  }, []);

  const scrollToProject = (index) => {
    const section = sectionRef.current;
    if (!section) return;

    const targetIndex = (index + projects.length) % projects.length;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const progress = projects.length <= 1 ? 0 : targetIndex / (projects.length - 1);

    window.scrollTo({
      top: sectionTop + scrollable * progress,
      behavior: 'smooth',
    });
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 42) {
      scrollToProject(activeProject + (delta < 0 ? 1 : -1));
    }
  };

  const totalCount = String(projects.length).padStart(2, '0');
  const scrollRunwayVh = 100 + Math.max(projects.length - 1, 1) * 95;

  return (
    <section
      id="projects"
      className="projects"
      ref={sectionRef}
      style={{ height: `${scrollRunwayVh}vh` }}
    >
      <div className="projectSticky">
        <div className="shell">
          <div className="sectionHeader">
            <p className="sectionKicker">{t(projectsUi.kicker)}</p>
            <h2>{t(projectsUi.title)}</h2>
            <p>{t(projectsUi.subtitle)}</p>
          </div>

          <div
            className="projectSlider"
            style={{
              '--slide-width': `${slideWidth}px`,
              '--slide-gap': `${metricsRef.current.gap}px`,
            }}
          >
            <div className="projectSliderTop">
              <div>
                <span>
                  {projects[activeProject].index} / {totalCount}
                </span>
                <strong>{t(projects[activeProject].title)}</strong>
              </div>
              <div className="projectControls" aria-label="Project controls">
                <span className="scrollHint" aria-hidden="true">
                  {t(projectsUi.scrollHint)}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToProject(activeProject - 1)}
                  aria-label="Previous project"
                >
                  {t(projectsUi.prevBtn)}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToProject(activeProject + 1)}
                  aria-label="Next project"
                >
                  {t(projectsUi.nextBtn)}
                </button>
              </div>
            </div>

            <div
              className="projectViewport"
              ref={viewportRef}
              aria-live="polite"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="projectTrack" ref={trackRef}>
                {projects.map((project, index) => {
                  const isActive = index === activeProject;
                  const isUnlocked = unlockedIds?.has(project.id);

                  return (
                    <a
                      className={`projectSlide ${isActive ? 'isActive' : ''}`}
                      href={`#case-${project.id}`}
                      key={project.id}
                      ref={(el) => {
                        slideRefs.current[index] = el;
                      }}
                      onClick={(event) => {
                        event.preventDefault();
                        if (!isActive) {
                          scrollToProject(index);
                        } else {
                          onOpenProject?.(project);
                        }
                      }}
                      aria-label={`${t(project.title)} - ${t(projectsUi.viewCase)}`}
                    >
                      <ProjectVisual
                        className={project.imageClass}
                        coverImage={project.coverImage}
                        alt={t(project.title)}
                      />
                      <div className="projectText">
                        <div className="projectMetaRow">
                          <span>{project.index}</span>
                          {project.isProtected && (
                            <em className={`ndaPill ${isUnlocked ? 'isUnlocked' : ''}`}>
                              {isUnlocked ? t(projectsUi.unlockedTag) : t(projectsUi.protectedTag)}
                            </em>
                          )}
                        </div>
                        <p>{t(project.type)}</p>
                        <h3>{t(project.title)}</h3>
                        <small>{t(project.summary)}</small>
                        <div className="projectActionRow">
                          <span className="caseCtaChip">
                            {t(projectsUi.viewCase)} →
                          </span>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="projectFooter">
              <div className="projectProgressTrack" aria-hidden="true">
                <div className="projectProgressFill" ref={progressFillRef} />
              </div>
              <div className="projectDots" aria-label="Project selector">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    className={index === activeProject ? 'isActive' : ''}
                    key={project.id}
                    onClick={() => scrollToProject(index)}
                    aria-label={`${t(project.title)}`}
                  >
                    <span>{project.index}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
