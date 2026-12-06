import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { labExperiments, labUi } from '../data/craftLab';
import AIStateMachineSandbox from './AIStateMachineSandbox';

export default function CraftLab() {
  const { t } = useLanguage();
  const [activeExpId, setActiveExpId] = useState(labExperiments[0].id);

  return (
    <section id="lab" className="craftLab sectionPad">
      <div className="shell">
        <div className="sectionHeader">
          <p className="sectionKicker">{t(labUi.kicker)}</p>
          <h2>{t(labUi.title)}</h2>
          <p>{t(labUi.subtitle)}</p>
        </div>

        <div className="labExperimentBar" role="tablist" aria-label={t(labUi.title)}>
          {labExperiments.map((exp) => (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={exp.id === activeExpId}
              className={`labExpTab ${exp.id === activeExpId ? 'isActive' : ''}`}
              onClick={() => setActiveExpId(exp.id)}
            >
              <span>{exp.index}</span>
              <strong>{t(exp.name)}</strong>
              <em>{t(exp.tag)}</em>
            </button>
          ))}
          <span className="labSlotHint">{t(labUi.extensibleSlotLabel)}</span>
        </div>

        {activeExpId === 'ai-state-machine' && <AIStateMachineSandbox />}
      </div>
    </section>
  );
}
