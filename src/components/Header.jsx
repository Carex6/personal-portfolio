import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { contactInfo, headerUi, navItems, siteMeta } from '../data/profile';

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="downloadIcon"
    >
      <path
        d="M8 2.25V10.25M8 10.25L4.75 7M8 10.25L11.25 7M2.75 12.75H13.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const resumeHref = `${import.meta.env.BASE_URL}${contactInfo.resumeFile}`;

  return (
    <header className={`siteHeader ${isScrolled ? 'isScrolled' : ''} ${menuOpen ? 'isMenuOpen' : ''}`}>
      <div className="siteHeaderBar">
        <a
          className="brand"
          href="#hero"
          aria-label={t(headerUi.homeAriaLabel)}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brandMark" />
          <span>{siteMeta.brand}</span>
        </a>

        <nav className="navLinks" aria-label={t(headerUi.navAriaLabel)}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="headerActions">
          <button
            type="button"
            className="langToggle"
            onClick={toggleLang}
            aria-label={t(headerUi.langSwitchAria)}
          >
            <span className={lang === 'zh' ? 'isActiveLang' : ''}>中</span>
            <span className="langDivider">/</span>
            <span className={lang === 'en' ? 'isActiveLang' : ''}>EN</span>
          </button>

          <a
            className="resumeButton"
            href={resumeHref}
            download={contactInfo.resumeDownloadName}
            aria-label={t(headerUi.downloadPdfAria)}
          >
            <DownloadIcon />
            <span>{t(headerUi.downloadPdf)}</span>
          </a>

          <a className="contactButton" href="#contact">
            {t(headerUi.contact)}
          </a>

          <button
            type="button"
            className="menuToggle"
            aria-label={menuOpen ? t(headerUi.toggleMenuClose) : t(headerUi.toggleMenuOpen)}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobileNavPanel" role="dialog" aria-label={t(headerUi.mobileNavAriaLabel)}>
          <nav className="mobileNavLinks" aria-label={t(headerUi.mobileNavAriaLabel)}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {t(item.label)}
              </a>
            ))}
          </nav>
          <div className="mobileNavActions">
            <a
              className="resumeButton"
              href={resumeHref}
              download={contactInfo.resumeDownloadName}
              onClick={() => setMenuOpen(false)}
            >
              <DownloadIcon />
              <span>{t(headerUi.downloadPdfMobile)}</span>
            </a>
            <a className="contactButton" href="#contact" onClick={() => setMenuOpen(false)}>
              {t(headerUi.contact)}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
