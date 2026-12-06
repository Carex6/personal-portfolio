import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { projectsUi } from '../data/projects';
import { ProjectVisual } from './Projects';

export default function CaseStudyDrawer({
  project,
  projects,
  onClose,
  onNavigate,
  unlockedIds,
  onUnlock,
}) {
  const { t } = useLanguage();
  const { copyToClipboard, showToast } = useToast();
  const bodyRef = useRef(null);
  const [passInput, setPassInput] = useState('');
  const [ndaError, setNdaError] = useState(false);

  const isOpen = Boolean(project);
  const currentIdx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx >= 0 ? projects[(currentIdx - 1 + projects.length) % projects.length] : null;
  const nextProject = currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;
  const isLocked = Boolean(project?.isProtected && !unlockedIds?.has(project.id));

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    setPassInput('');
    setNdaError(false);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  if (!project) return null;

  const ui = projectsUi.drawer;

  const handleUnlockSubmit = (event) => {
    event.preventDefault();
    if (passInput.trim() === project.ndaPassword) {
      setNdaError(false);
      onUnlock(project.id);
      showToast(t(ui.nda.unlockSuccess));
    } else {
      setNdaError(true);
    }
  };

  const handleDemoUnlock = () => {
    const code = project.ndaPassword || 'demo2026';
    setPassInput(code);
    setNdaError(false);
    onUnlock(project.id);
    showToast(t(ui.nda.unlockSuccess));
  };

  const handlePrototypeClick = (event) => {
    if (project.prototypeUrl === '#lab') {
      event.preventDefault();
      onClose();
      window.setTimeout(() => {
        document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  return (
    <div
      className="drawerBackdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <aside
        className="caseDrawer"
        role="dialog"
        aria-modal="true"
        aria-label={t(project.title)}
      >
        <div className="drawerTopBar">
          <div className="drawerBreadcrumb">
            <span>{project.index}</span>
            <em>{t(project.type)}</em>
            {project.isProtected && (
              <span className={`ndaPill ${isLocked ? '' : 'isUnlocked'}`}>
                {isLocked ? t(projectsUi.protectedTag) : t(projectsUi.unlockedTag)}
              </span>
            )}
          </div>
          <div className="drawerTopActions">
            <button
              type="button"
              className="drawerCopyBtn"
              onClick={() =>
                copyToClipboard(t(project.title), `${t(ui.copiedTitle)}${t(project.title)}`)
              }
            >
              {t(ui.copyLinkCta)}
            </button>
            <button
              type="button"
              className="drawerCloseBtn"
              onClick={onClose}
              aria-label={t(ui.closeLabel)}
            >
              ✕
            </button>
          </div>
        </div>

        <div className="drawerBody" ref={bodyRef}>
          <div className="drawerHeroBlock">
            <h2>{t(project.title)}</h2>
            <p className="drawerSummary">{t(project.summary)}</p>

            <div className="drawerMetaGrid">
              <div>
                <span>{t(ui.roleLabel)}</span>
                <strong>{t(project.role)}</strong>
              </div>
              <div>
                <span>{t(ui.timelineLabel)}</span>
                <strong>{t(project.timeline)}</strong>
              </div>
              <div>
                <span>{t(ui.toolsLabel)}</span>
                <div className="drawerToolTags">
                  {project.tools.map((tool) => (
                    <em key={tool}>{tool}</em>
                  ))}
                </div>
              </div>
            </div>

            {project.prototypeUrl && (
              <div className="drawerHeroActions">
                <a
                  className="primaryButton"
                  href={project.prototypeUrl}
                  target={project.prototypeUrl.startsWith('#') ? undefined : '_blank'}
                  rel={project.prototypeUrl.startsWith('#') ? undefined : 'noreferrer'}
                  onClick={handlePrototypeClick}
                >
                  {t(ui.prototypeCta)} →
                </a>
              </div>
            )}
          </div>

          <div className="drawerMetricsGrid">
            {project.metrics.map((metric) => (
              <div className="drawerMetricCard" key={metric.value}>
                <strong>{metric.value}</strong>
                <span>{t(metric.label)}</span>
              </div>
            ))}
          </div>

          <section className="drawerSection">
            <h3>{t(ui.overviewTitle)}</h3>
            <p>{t(project.overview)}</p>
          </section>

          {isLocked ? (
            <section className="ndaGateCard" aria-label={t(ui.nda.badge)}>
              <div className="ndaLockBadge">{t(ui.nda.badge)}</div>
              <h3>{t(ui.nda.title)}</h3>
              <p>{t(ui.nda.desc)}</p>

              <form className="ndaForm" onSubmit={handleUnlockSubmit}>
                <input
                  type="password"
                  value={passInput}
                  onChange={(e) => {
                    setPassInput(e.target.value);
                    if (ndaError) setNdaError(false);
                  }}
                  placeholder={t(ui.nda.inputPlaceholder)}
                  aria-label={t(ui.nda.inputPlaceholder)}
                />
                <button type="submit" className="primaryButton">
                  {t(ui.nda.unlockBtn)}
                </button>
              </form>

              {ndaError && <p className="ndaErrorMsg">{t(ui.nda.wrongCode)}</p>}

              <button type="button" className="ndaDemoBtn" onClick={handleDemoUnlock}>
                {t(ui.nda.demoFillBtn)}
              </button>
            </section>
          ) : (
            <>
              <section className="drawerSection">
                <h3>{t(ui.challengeTitle)}</h3>
                <p>{t(project.challenge)}</p>
              </section>

              <section className="drawerSection">
                <h3>{t(ui.solutionTitle)}</h3>
                <div className="drawerSteps">
                  {project.solutionSteps.map((step) => (
                    <article className="drawerStepCard" key={step.tag}>
                      <div className="drawerStepCopy">
                        <span>{step.tag}</span>
                        <h4>{t(step.title)}</h4>
                        <p>{t(step.desc)}</p>
                      </div>
                      <div className="drawerStepVisual">
                        {step.image ? (
                          <img src={step.image} alt={t(step.title)} loading="lazy" />
                        ) : (
                          <div className="drawerVisualMock">
                            <ProjectVisual className={project.imageClass} />
                            <small>{t(ui.visualPlaceholder)}</small>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="drawerSection drawerEngineeringCallout">
                <h3>{t(ui.engineeringTitle)}</h3>
                <p>{t(project.engineeringNote)}</p>
              </section>

              <section className="drawerSection">
                <h3>{t(ui.outcomeTitle)}</h3>
                <p>{t(project.outcome)}</p>
              </section>
            </>
          )}

          <div className="drawerFooterNav">
            {prevProject && (
              <button
                type="button"
                className="drawerNavCard"
                onClick={() => onNavigate(prevProject.id)}
              >
                <span>← {t(ui.prevProject)}</span>
                <strong>
                  {prevProject.index} · {t(prevProject.title)}
                </strong>
              </button>
            )}
            {nextProject && (
              <button
                type="button"
                className="drawerNavCard alignRight"
                onClick={() => onNavigate(nextProject.id)}
              >
                <span>{t(ui.nextProject)} →</span>
                <strong>
                  {nextProject.index} · {t(nextProject.title)}
                </strong>
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
