import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { pickText, useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { aiScenarios, labUi, stateRationales } from '../data/craftLab';

const PRIMARY_STATES = ['idle', 'reasoning', 'tooling', 'streaming', 'complete'];
const BRANCH_STATES = ['interrupted', 'error'];

function renderInlineFormatting(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${keyPrefix}-b-${idx}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={`${keyPrefix}-c-${idx}`}>{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

export default function AIStateMachineSandbox() {
  const { lang, t } = useLanguage();
  const { showToast, copyToClipboard } = useToast();

  const [scenarioId, setScenarioId] = useState(aiScenarios[0].id);
  const [fsmState, setFsmState] = useState('idle');
  const [visitedStates, setVisitedStates] = useState(['idle']);
  const [reasoningDoneCount, setReasoningDoneCount] = useState(0);
  const [reasoningExpanded, setReasoningExpanded] = useState(true);
  const [toolDone, setToolDone] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [activeCitationId, setActiveCitationId] = useState(null);
  const [accepted, setAccepted] = useState(false);

  const [ttftMs, setTtftMs] = useState(900);
  const [speedTps, setSpeedTps] = useState(48);
  const [autoCollapseReasoning, setAutoCollapseReasoning] = useState(true);

  const containerRef = useRef(null);
  const citationRefs = useRef({});
  const runIdRef = useRef(0);
  const timersRef = useRef({ timeouts: new Set(), interval: 0 });
  const hasAutoStartedRef = useRef(false);

  const ttftRef = useRef(ttftMs);
  const speedRef = useRef(speedTps);
  const autoCollapseRef = useRef(autoCollapseReasoning);
  const langRef = useRef(lang);

  ttftRef.current = ttftMs;
  speedRef.current = speedTps;
  autoCollapseRef.current = autoCollapseReasoning;
  langRef.current = lang;

  const scenario = useMemo(
    () => aiScenarios.find((item) => item.id === scenarioId) || aiScenarios[0],
    [scenarioId],
  );

  const localizedSegments = useMemo(
    () =>
      scenario.segments.map((seg) => ({
        text: pickText(seg.text, lang),
        citationId: seg.citationId,
      })),
    [scenario, lang],
  );

  const totalChars = useMemo(
    () => localizedSegments.reduce((sum, seg) => sum + seg.text.length, 0),
    [localizedSegments],
  );

  const fullPlainText = useMemo(
    () => localizedSegments.map((seg) => seg.text).join(''),
    [localizedSegments],
  );

  const clearTimers = useCallback(() => {
    timersRef.current.timeouts.forEach((id) => window.clearTimeout(id));
    timersRef.current.timeouts.clear();
    if (timersRef.current.interval) {
      window.clearInterval(timersRef.current.interval);
      timersRef.current.interval = 0;
    }
  }, []);

  const scheduleTimeout = useCallback((runId, fn, delay) => {
    const id = window.setTimeout(() => {
      timersRef.current.timeouts.delete(id);
      if (runId !== runIdRef.current) return;
      fn();
    }, delay);
    timersRef.current.timeouts.add(id);
  }, []);

  const beginStreaming = useCallback(
    (runId, startChars, targetTotal, autoInterruptAt = null) => {
      setFsmState('streaming');
      setVisitedStates((prev) => (prev.includes('streaming') ? prev : [...prev, 'streaming']));

      let cursor = startChars;
      if (timersRef.current.interval) {
        window.clearInterval(timersRef.current.interval);
      }

      timersRef.current.interval = window.setInterval(() => {
        if (runId !== runIdRef.current) {
          clearTimers();
          return;
        }
        const charsPerTick = Math.max(1, Math.round((speedRef.current * 1.6) / 25));
        cursor = Math.min(targetTotal, cursor + charsPerTick);
        setCharCount(cursor);

        if (autoInterruptAt != null && cursor >= autoInterruptAt && cursor < targetTotal) {
          clearTimers();
          setFsmState('interrupted');
          setVisitedStates((prev) =>
            prev.includes('interrupted') ? prev : [...prev, 'interrupted'],
          );
          return;
        }

        if (cursor >= targetTotal) {
          clearTimers();
          setFsmState('complete');
          setVisitedStates((prev) => (prev.includes('complete') ? prev : [...prev, 'complete']));
          if (autoCollapseRef.current) {
            setReasoningExpanded(false);
          }
        }
      }, 40);
    },
    [clearTimers],
  );

  const startRun = useCallback(
    ({
      scenarioObj = scenario,
      forceTimeout = false,
      autoInterruptAt = null,
      fastComplete = false,
    } = {}) => {
      const runId = ++runIdRef.current;
      clearTimers();

      const targetTotal = scenarioObj.segments.reduce(
        (sum, seg) => sum + pickText(seg.text, langRef.current).length,
        0,
      );

      setAccepted(false);
      setActiveCitationId(null);

      if (fastComplete) {
        setReasoningDoneCount(scenarioObj.reasoningSteps.length);
        setToolDone(true);
        setCharCount(targetTotal);
        setReasoningExpanded(!autoCollapseRef.current);
        setFsmState('complete');
        setVisitedStates(['idle', 'reasoning', 'tooling', 'streaming', 'complete']);
        return;
      }

      setCharCount(0);
      setToolDone(false);
      setReasoningDoneCount(0);
      setReasoningExpanded(true);
      setFsmState('reasoning');
      setVisitedStates(['idle', 'reasoning']);

      const currentTtft = ttftRef.current;
      const steps = scenarioObj.reasoningSteps;
      const reasoningTime = Math.max(240, Math.round(currentTtft * 0.65));
      const stepInterval = Math.max(80, Math.floor(reasoningTime / Math.max(steps.length, 1)));

      steps.forEach((_, idx) => {
        scheduleTimeout(
          runId,
          () => setReasoningDoneCount(idx + 1),
          stepInterval * (idx + 1),
        );
      });

      scheduleTimeout(
        runId,
        () => {
          setReasoningDoneCount(steps.length);
          setFsmState('tooling');
          setVisitedStates((prev) => (prev.includes('tooling') ? prev : [...prev, 'tooling']));

          const toolWait = Math.max(200, Math.round(currentTtft * 0.35));
          scheduleTimeout(
            runId,
            () => {
              if (forceTimeout) {
                setToolDone(false);
                setFsmState('error');
                setVisitedStates((prev) => (prev.includes('error') ? prev : [...prev, 'error']));
                return;
              }
              setToolDone(true);
              beginStreaming(runId, 0, targetTotal, autoInterruptAt);
            },
            toolWait,
          );
        },
        reasoningTime,
      );
    },
    [beginStreaming, clearTimers, scenario, scheduleTimeout],
  );

  // Auto-start once when Craft Lab scrolls into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoStartedRef.current) {
          hasAutoStartedRef.current = true;
          startRun({ scenarioObj: aiScenarios[0], fastComplete: reducedMotion });
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [startRun]);

  // Keep sandbox state consistent if user switches language mid-run or after completion
  const prevLangRef = useRef(lang);
  useEffect(() => {
    if (prevLangRef.current === lang) return;
    prevLangRef.current = lang;

    if (fsmState === 'complete') {
      setCharCount(totalChars);
    } else if (fsmState === 'interrupted') {
      setCharCount((prev) => Math.min(prev, totalChars));
    } else if (fsmState === 'reasoning' || fsmState === 'tooling' || fsmState === 'streaming') {
      startRun({ scenarioObj: scenario });
    }
  }, [lang, fsmState, scenario, startRun, totalChars]);

  // Clean up timers on unmount
  useEffect(() => clearTimers, [clearTimers]);

  const handleSelectScenario = (nextScenario) => {
    setScenarioId(nextScenario.id);
    hasAutoStartedRef.current = true;
    startRun({
      scenarioObj: nextScenario,
      forceTimeout: Boolean(nextScenario.autoTriggerTimeoutOnce),
    });
  };

  const handleStop = () => {
    runIdRef.current += 1;
    clearTimers();
    setFsmState('interrupted');
    setVisitedStates((prev) => (prev.includes('interrupted') ? prev : [...prev, 'interrupted']));
  };

  const handleContinue = () => {
    const runId = ++runIdRef.current;
    clearTimers();
    setReasoningDoneCount(scenario.reasoningSteps.length);

    if (!toolDone) {
      setFsmState('tooling');
      setVisitedStates((prev) => (prev.includes('tooling') ? prev : [...prev, 'tooling']));
      scheduleTimeout(
        runId,
        () => {
          setToolDone(true);
          beginStreaming(runId, charCount, totalChars, null);
        },
        220,
      );
      return;
    }

    beginStreaming(runId, charCount, totalChars, null);
  };

  const handleSimulateInterrupt = () => {
    hasAutoStartedRef.current = true;
    if (fsmState === 'reasoning' || fsmState === 'tooling' || fsmState === 'streaming') {
      handleStop();
      return;
    }
    startRun({
      scenarioObj: scenario,
      forceTimeout: false,
      autoInterruptAt: Math.max(48, Math.floor(totalChars * 0.44)),
    });
  };

  const handleSimulateTimeout = () => {
    hasAutoStartedRef.current = true;
    runIdRef.current += 1;
    clearTimers();
    setAccepted(false);
    setReasoningDoneCount(scenario.reasoningSteps.length);
    setReasoningExpanded(true);
    setToolDone(false);
    setFsmState('error');
    setVisitedStates(['idle', 'reasoning', 'tooling', 'error']);
  };

  const handleCitationClick = (id) => {
    setActiveCitationId(id);
    citationRefs.current[id]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  const visibleLimit = fsmState === 'complete' ? totalChars : charCount;
  const renderedSegments = [];
  let remaining = visibleLimit;
  for (let i = 0; i < localizedSegments.length && remaining > 0; i += 1) {
    const seg = localizedSegments[i];
    const slice = seg.text.slice(0, remaining);
    remaining -= slice.length;
    renderedSegments.push({ ...seg, slice, key: `${scenario.id}-${i}` });
  }

  const isRunning = fsmState === 'reasoning' || fsmState === 'tooling' || fsmState === 'streaming';
  const currentRationale = stateRationales[fsmState] || stateRationales.idle;

  return (
    <div className="aiSandboxGrid" ref={containerRef}>
      {/* Left Pane: Live Interactive AI Canvas */}
      <div className="sandboxCanvas">
        <div className="sandboxPaneHeader">
          <span className="sandboxBadge">{t(labUi.canvasBadge)}</span>
          <div className="sandboxActionGroup">
            {isRunning ? (
              <button type="button" className="sandboxBtn dangerBtn" onClick={handleStop}>
                ■ {t(labUi.stopBtn)}
              </button>
            ) : (
              <button
                type="button"
                className="sandboxBtn primarySmallBtn"
                onClick={() => startRun({ scenarioObj: scenario, forceTimeout: false })}
              >
                ↻ {t(labUi.runBtn)}
              </button>
            )}
          </div>
        </div>

        {/* Scenario Switcher */}
        <div className="scenarioTabs" role="tablist" aria-label="AI Scenarios">
          {aiScenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === scenario.id}
              className={`scenarioTab ${item.id === scenario.id ? 'isActive' : ''}`}
              onClick={() => handleSelectScenario(item)}
            >
              {t(item.label)}
            </button>
          ))}
        </div>

        {/* Prompt Bar */}
        <div className="promptBar">
          <span>{t(labUi.promptLabel)}</span>
          <p>{t(scenario.prompt)}</p>
        </div>

        {/* Reasoning Trace Accordion */}
        {fsmState !== 'idle' && (
          <div className={`traceCard ${fsmState === 'reasoning' ? 'isLive' : ''}`}>
            <button
              type="button"
              className="traceToggle"
              aria-expanded={reasoningExpanded}
              onClick={() => setReasoningExpanded((prev) => !prev)}
            >
              <span className="traceTitleRow">
                <i className={`tracePulse ${fsmState === 'reasoning' ? 'isSpinning' : 'isDone'}`} />
                <strong>
                  {fsmState === 'reasoning'
                    ? t(labUi.reasoningLabel)
                    : t(labUi.reasoningDoneLabel)}
                </strong>
                <em>
                  ({Math.min(reasoningDoneCount, scenario.reasoningSteps.length)}/
                  {scenario.reasoningSteps.length})
                </em>
              </span>
              <span>{reasoningExpanded ? '−' : '+'}</span>
            </button>

            {reasoningExpanded && (
              <ul className="traceSteps">
                {scenario.reasoningSteps.map((step, idx) => {
                  const done = idx < reasoningDoneCount;
                  const active = idx === reasoningDoneCount && fsmState === 'reasoning';
                  return (
                    <li
                      key={`${scenario.id}-step-${idx}`}
                      className={`${done ? 'isDone' : ''} ${active ? 'isCurrent' : ''}`}
                    >
                      <span className="traceStepIcon">{done ? '✓' : active ? '●' : '○'}</span>
                      <span className="traceStepText">{t(step.text)}</span>
                      <span className="traceStepTime">{step.duration}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {/* Tool Call Strip */}
        {(fsmState === 'tooling' || toolDone || fsmState === 'error') && (
          <div
            className={`toolChip ${fsmState === 'tooling' ? 'isActive' : ''} ${
              fsmState === 'error' ? 'isError' : ''
            }`}
          >
            <span className="toolChipTag">{t(labUi.toolLabel)}</span>
            <code>{scenario.toolCall.name}</code>
            {toolDone && <em>{t(scenario.toolCall.summary)}</em>}
          </div>
        )}

        {/* Error Recovery Card */}
        {fsmState === 'error' && (
          <div className="sandboxErrorBox" role="alert">
            <strong>{t(labUi.errorTitle)}</strong>
            <p>{t(labUi.errorDesc)}</p>
            <button
              type="button"
              className="primaryButton"
              onClick={() => startRun({ scenarioObj: scenario, forceTimeout: false })}
            >
              {t(labUi.retryBtn)}
            </button>
          </div>
        )}

        {/* Streaming / Completed / Interrupted Output */}
        {renderedSegments.length > 0 && (
          <div className="streamOutputBox">
            <div className="streamContent">
              {renderedSegments.map((seg) => {
                if (seg.citationId != null && seg.slice === `[${seg.citationId}]`) {
                  return (
                    <button
                      type="button"
                      key={seg.key}
                      className={`citationChip ${
                        activeCitationId === seg.citationId ? 'isActive' : ''
                      }`}
                      onClick={() => handleCitationClick(seg.citationId)}
                    >
                      {seg.slice}
                    </button>
                  );
                }
                return (
                  <React.Fragment key={seg.key}>
                    {renderInlineFormatting(seg.slice, seg.key)}
                  </React.Fragment>
                );
              })}
              {fsmState === 'streaming' && <span className="streamCursor" aria-hidden="true" />}
            </div>

            {fsmState === 'interrupted' && (
              <div className="interruptedBar">
                <p>{t(labUi.interruptedBanner)}</p>
                <div className="interruptedActions">
                  <button type="button" className="sandboxBtn primarySmallBtn" onClick={handleContinue}>
                    ▶ {t(labUi.continueBtn)}
                  </button>
                  <button
                    type="button"
                    className="sandboxBtn"
                    onClick={() => startRun({ scenarioObj: scenario, forceTimeout: false })}
                  >
                    ↻ {t(labUi.restartBtn)}
                  </button>
                </div>
              </div>
            )}

            {fsmState === 'complete' && (
              <div className="completeActionBar">
                <button
                  type="button"
                  className={`sandboxBtn ${accepted ? 'isAccepted' : 'primarySmallBtn'}`}
                  onClick={() => {
                    setAccepted(true);
                    showToast(t(labUi.acceptedToast));
                  }}
                >
                  {accepted ? t(labUi.acceptedBtn) : t(labUi.acceptBtn)}
                </button>
                <button
                  type="button"
                  className="sandboxBtn"
                  onClick={() => copyToClipboard(fullPlainText, t(labUi.copiedToast))}
                >
                  {t(labUi.copyBtn)}
                </button>
                <button
                  type="button"
                  className="sandboxBtn"
                  onClick={() => startRun({ scenarioObj: scenario, forceTimeout: false })}
                >
                  ↻ {t(labUi.restartBtn)}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Source Grounding Tray */}
        {(fsmState === 'complete' || (fsmState === 'interrupted' && visibleLimit > 0)) && (
          <div className="groundingTray">
            <p className="groundingHeading">{t(labUi.citationsTitle)}</p>
            <div className="groundingCards">
              {scenario.citations.map((cit) => (
                <button
                  type="button"
                  key={`${scenario.id}-cit-${cit.id}`}
                  ref={(el) => {
                    citationRefs.current[cit.id] = el;
                  }}
                  className={`groundingCard ${activeCitationId === cit.id ? 'isActive' : ''}`}
                  onClick={() => setActiveCitationId(cit.id)}
                >
                  <div className="groundingCardTop">
                    <span className="groundingIdx">[{cit.id}]</span>
                    <strong>{cit.source}</strong>
                    <em>
                      {t(labUi.confidenceLabel)} {cit.confidence}
                    </em>
                  </div>
                  <p>{t(cit.excerpt)}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Pane: State Machine Visualizer & UX Inspector */}
      <aside className="sandboxInspector" aria-label={t(labUi.inspectorBadge)}>
        <div className="sandboxPaneHeader">
          <span className="sandboxBadge purple">{t(labUi.inspectorBadge)}</span>
        </div>

        {/* Visual FSM Flow */}
        <div className="fsmPipeline">
          <div className="fsmMainRow">
            {PRIMARY_STATES.map((stateKey, idx) => {
              const isCurrent = fsmState === stateKey;
              const isVisited = visitedStates.includes(stateKey);
              return (
                <React.Fragment key={stateKey}>
                  <span
                    className={`fsmNode ${isCurrent ? 'isCurrent' : ''} ${
                      isVisited ? 'isVisited' : ''
                    }`}
                  >
                    {labUi.stateLabels[stateKey]}
                  </span>
                  {idx < PRIMARY_STATES.length - 1 && <i className="fsmArrow">→</i>}
                </React.Fragment>
              );
            })}
          </div>
          <div className="fsmBranchRow">
            {BRANCH_STATES.map((stateKey) => {
              const isCurrent = fsmState === stateKey;
              const isVisited = visitedStates.includes(stateKey);
              return (
                <span
                  key={stateKey}
                  className={`fsmNode branch ${stateKey} ${isCurrent ? 'isCurrent' : ''} ${
                    isVisited ? 'isVisited' : ''
                  }`}
                >
                  ↳ {labUi.stateLabels[stateKey]}
                </span>
              );
            })}
          </div>
        </div>

        {/* Live Telemetry */}
        <div className="telemetryGrid">
          <div className="telemetryCell">
            <span>{t(labUi.telemetry.state)}</span>
            <strong className={`stateText-${fsmState}`}>{labUi.stateLabels[fsmState]}</strong>
          </div>
          <div className="telemetryCell">
            <span>{t(labUi.telemetry.ttft)}</span>
            <strong>{ttftMs} ms</strong>
          </div>
          <div className="telemetryCell">
            <span>{t(labUi.telemetry.speed)}</span>
            <strong>{speedTps} tok/s</strong>
          </div>
          <div className="telemetryCell">
            <span>{t(labUi.telemetry.tokens)}</span>
            <strong>
              {visibleLimit} / {totalChars}
            </strong>
          </div>
        </div>

        {/* UX Tuning Sliders & Fault Injection */}
        <div className="inspectorControls">
          <p className="inspectorSectionLabel">{t(labUi.controls.title)}</p>

          <label className="sliderField">
            <span>
              {t(labUi.controls.ttftLabel)}
              <strong>{ttftMs} ms</strong>
            </span>
            <input
              type="range"
              min="200"
              max="2400"
              step="100"
              value={ttftMs}
              onChange={(e) => setTtftMs(Number(e.target.value))}
            />
          </label>

          <label className="sliderField">
            <span>
              {t(labUi.controls.speedLabel)}
              <strong>{speedTps} tok/s</strong>
            </span>
            <input
              type="range"
              min="20"
              max="90"
              step="4"
              value={speedTps}
              onChange={(e) => setSpeedTps(Number(e.target.value))}
            />
          </label>

          <label className="toggleField">
            <input
              type="checkbox"
              checked={autoCollapseReasoning}
              onChange={(e) => setAutoCollapseReasoning(e.target.checked)}
            />
            <span>{t(labUi.controls.autoCollapseLabel)}</span>
          </label>

          <div className="faultButtons">
            <button type="button" className="sandboxBtn" onClick={handleSimulateInterrupt}>
              ⏸ {t(labUi.controls.simulateInterruptBtn)}
            </button>
            <button type="button" className="sandboxBtn dangerBtn" onClick={handleSimulateTimeout}>
              ⚠ {t(labUi.controls.simulateTimeoutBtn)}
            </button>
          </div>
        </div>

        {/* Dynamic UX Design Rationale */}
        <div className="rationaleCard" aria-live="polite">
          <span>{t(labUi.rationaleHeading)}</span>
          <h4>{t(currentRationale.title)}</h4>
          <p>{t(currentRationale.rationale)}</p>
          <div className="rationaleMetric">
            <span>{t(labUi.focusMetricHeading)}</span>
            <strong>{t(currentRationale.metricFocus)}</strong>
          </div>
        </div>
      </aside>
    </div>
  );
}
