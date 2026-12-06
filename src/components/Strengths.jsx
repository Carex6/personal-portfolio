import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { strengths, strengthsSection } from '../data/profile';

export default function Strengths() {
  const { t } = useLanguage();

  return (
    <section id="strengths" className="strengths sectionPad">
      <div className="shell">
        <div className="sectionHeader compact">
          <p className="sectionKicker">{t(strengthsSection.kicker)}</p>
          <h2>{t(strengthsSection.title)}</h2>
          <p>{t(strengthsSection.subtitle)}</p>
        </div>
        <div className="strengthGrid">
          {strengths.map((strength, index) => (
            <article className="strengthCard" key={strength.title.en}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{t(strength.title)}</h3>
              <p>{t(strength.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
