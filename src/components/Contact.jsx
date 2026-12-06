import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { aboutData, contactInfo, contactSection, siteMeta } from '../data/profile';

export default function Contact() {
  const { t } = useLanguage();
  const { copyToClipboard } = useToast();

  return (
    <section id="contact" className="contact sectionFull">
      <div className="contactHalo" />
      <div className="shell contactInner">
        <p className="sectionKicker">{t(contactSection.kicker)}</p>
        <h2>{t(contactSection.title)}</h2>
        <p className="contactSubtitle">{t(contactSection.subtitle)}</p>
        <div className="contactActions">
          <button
            type="button"
            className="primaryButton"
            onClick={() =>
              copyToClipboard(contactInfo.email, `${t(aboutData.copiedEmail)}${contactInfo.email}`)
            }
          >
            {t(contactSection.copyEmailBtn)} ({contactInfo.email})
          </button>
          <button
            type="button"
            className="ghostButton"
            onClick={() =>
              copyToClipboard(contactInfo.wechat, `${t(aboutData.copiedWechat)}${contactInfo.wechat}`)
            }
          >
            {t(contactSection.copyWechatBtn)}
          </button>
          <a className="ghostButton" href={`mailto:${contactInfo.email}`}>
            {t(contactSection.sendEmailBtn)}
          </a>
          <a className="ghostButton" href="#hero">
            {t(contactSection.backToTopBtn)}
          </a>
        </div>
        <footer>
          <span>{t(siteMeta.footerLabel)}</span>
          <span>{siteMeta.copyright}</span>
        </footer>
      </div>
    </section>
  );
}
