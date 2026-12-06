import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { aboutData, contactInfo, experiences } from '../data/profile';

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="1.75" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10.75 5.25V3.5C10.75 2.67 10.08 2 9.25 2H3.5C2.67 2 2 2.67 2 3.5V9.25C2 10.08 2.67 10.75 3.5 10.75H5.25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3.5H12.5M12.5 3.5V10M12.5 3.5L4.5 11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function About() {
  const { t } = useLanguage();
  const { copyToClipboard } = useToast();

  return (
    <section id="about" className="about sectionPad">
      <div className="shell aboutGrid">
        <div className="portraitPanel" aria-label={t(aboutData.portraitAria)}>
          <div className="portraitGlow" />
          <div className="portraitCard">
            <div className="portraitFigure">
              <span className="portraitHead" />
              <span className="portraitBody" />
            </div>
            <div className="portraitCaption">
              <span>{t(aboutData.portraitStatus)}</span>
              <strong>{t(aboutData.portraitRole)}</strong>
            </div>
          </div>
        </div>

        <div className="aboutContent">
          <p className="sectionKicker">{t(aboutData.kicker)}</p>
          <h2>{t(aboutData.title)}</h2>
          <p>{t(aboutData.bio)}</p>

          <div className="contactList" aria-label={t(aboutData.contactAria)}>
            <button
              type="button"
              className="copyActionCard"
              onClick={() =>
                copyToClipboard(contactInfo.email, `${t(aboutData.copiedEmail)}${contactInfo.email}`)
              }
            >
              <span className="copyActionMain">
                <small>{t(aboutData.emailLabel)}</small>
                <strong>{contactInfo.email}</strong>
              </span>
              <span className="copyActionBadge">
                <CopyIcon />
              </span>
            </button>

            <button
              type="button"
              className="copyActionCard"
              onClick={() =>
                copyToClipboard(contactInfo.wechat, `${t(aboutData.copiedWechat)}${contactInfo.wechat}`)
              }
            >
              <span className="copyActionMain">
                <small>{t(aboutData.wechatLabel)} · {t(aboutData.copyHint)}</small>
                <strong>{contactInfo.wechat}</strong>
              </span>
              <span className="copyActionBadge">
                <CopyIcon />
              </span>
            </button>

            <a
              className="copyActionCard externalCard"
              href={contactInfo.portfolioUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="copyActionMain">
                <small>GitHub</small>
                <strong>{t(contactInfo.portfolioLabel)}</strong>
              </span>
              <span className="copyActionBadge">
                <ExternalIcon />
              </span>
            </a>
          </div>

          <div className="timeline" aria-label={t(aboutData.timelineAria)}>
            {experiences.map((item) => (
              <article className="timelineItem" key={`${item.period}-${item.title.en}`}>
                <span>{item.period}</span>
                <div>
                  <h3>{t(item.title)}</h3>
                  <p className="timelinePlace">{t(item.place)}</p>
                  <p>{t(item.detail)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
