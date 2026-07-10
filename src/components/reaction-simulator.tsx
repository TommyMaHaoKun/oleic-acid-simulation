"use client";

import { useEffect, useRef, useState } from "react";
import { FullOleicStructure, ReactionDiagram } from "@/components/molecule-diagrams";
import { NET_EQUATION, REACTION_STAGES } from "@/lib/chemistry";
import styles from "./reaction-simulator.module.css";

type View = "centre" | "full";

export function ReactionSimulator() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showArrows, setShowArrows] = useState(true);
  const [view, setView] = useState<View>("centre");
  const [mirror, setMirror] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const current = REACTION_STAGES[stage];

  useEffect(() => {
    if (!playing) return;
    if (stage >= REACTION_STAGES.length - 1) return;

    const timer = window.setTimeout(() => {
      const nextStage = Math.min(stage + 1, REACTION_STAGES.length - 1);
      setStage(nextStage);
      if (nextStage > 0 && nextStage < REACTION_STAGES.length - 1) setView("centre");
      if (nextStage === REACTION_STAGES.length - 1) setPlaying(false);
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [playing, stage]);

  useEffect(() => {
    function pauseWhenHidden() {
      if (document.hidden) setPlaying(false);
    }

    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  function goToStage(next: number) {
    const nextStage = Math.max(0, Math.min(next, REACTION_STAGES.length - 1));
    setPlaying(false);
    setMirror(false);
    setStage(nextStage);
    if (nextStage > 0 && nextStage < REACTION_STAGES.length - 1) setView("centre");
  }

  function reset() {
    setPlaying(false);
    setMirror(false);
    setStage(0);
  }

  function handleKeyboard(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToStage(stage + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToStage(stage - 1);
    }
  }

  return (
    <div
      className={styles.simulator}
      ref={regionRef}
      tabIndex={0}
      onKeyDown={handleKeyboard}
      aria-label="Interactive oleic acid bromination simulator. Use the left and right arrow keys to change stages."
    >
      <div className={styles.toolbar}>
        <div className={styles.segmented} role="group" aria-label="Molecule view">
          <button className={styles.segment} data-active={view === "centre"} onClick={() => setView("centre")} type="button" aria-pressed={view === "centre"}>
            Reaction centre
          </button>
          <button
            className={styles.segment}
            data-active={view === "full"}
            onClick={() => setView("full")}
            type="button"
            aria-pressed={view === "full"}
            disabled={stage > 0 && stage < REACTION_STAGES.length - 1}
            title={stage > 0 && stage < REACTION_STAGES.length - 1 ? "Use Reaction centre to inspect mechanism intermediates" : undefined}
          >
            Full molecule
          </button>
        </div>
        <label className={styles.arrowToggle}>
          <input type="checkbox" checked={showArrows} onChange={(event) => setShowArrows(event.target.checked)} />
          Electron arrows
        </label>
      </div>

      <div className={styles.workspace}>
        <div className={styles.canvas}>
          {view === "centre" ? (
            <ReactionDiagram idPrefix="simulator-reaction" className={styles.diagram} stage={stage} showArrows={showArrows} mirror={mirror} />
          ) : (
            <FullOleicStructure
              idPrefix="simulator-full"
              className={styles.diagram}
              product={stage === REACTION_STAGES.length - 1}
              mirror={mirror}
            />
          )}
        </div>

        <section className={styles.panel} aria-labelledby="stage-title">
          <span className={styles.stageLabel}>Stage {stage + 1} / {REACTION_STAGES.length} · {current.label}</span>
          <h3 id="stage-title">{current.title}</h3>
          <p className={styles.summary}>{current.summary}</p>
          <dl className={styles.detailList}>
            <div>
              <dt>Species present</dt>
              <dd>{current.species}</dd>
            </div>
            <div>
              <dt>Electron accounting</dt>
              <dd>{current.electronMovement}</dd>
            </div>
            <div>
              <dt>Bond ledger</dt>
              <dd>
                <ul className={styles.bondList}>
                  {current.bonds.map((bond) => <li key={bond}>{bond}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
          {stage === REACTION_STAGES.length - 1 && (
            <button className={styles.mirrorButton} type="button" aria-pressed={mirror} onClick={() => setMirror((value) => !value)}>
              {mirror ? "Show first enantiomer" : "View mirror product"}
            </button>
          )}
        </section>
      </div>

      <div className={styles.equationRow}>
        <div>
          <span className={styles.equationLabel}>Balanced net equation</span>
          <span className={styles.equation}>C₁₈H₃₄O₂ + Br₂ → C₁₈H₃₄Br₂O₂</span>
        </div>
        <span className={styles.medium}>Br₂ · non-aqueous, non-nucleophilic medium</span>
      </div>

      <div className={styles.controls}>
        <div className={styles.transport}>
          <button className={styles.controlButton} type="button" onClick={() => goToStage(stage - 1)} disabled={stage === 0} aria-label="Previous stage">←</button>
          <button
            className={styles.playButton}
            type="button"
            onClick={() => {
              if (stage === REACTION_STAGES.length - 1) setStage(0);
              setPlaying((value) => !value);
            }}
            aria-label={playing ? "Pause reaction" : "Play reaction"}
          >
            {playing ? "Ⅱ" : "▶"}
          </button>
          <button className={styles.controlButton} type="button" onClick={() => goToStage(stage + 1)} disabled={stage === REACTION_STAGES.length - 1} aria-label="Next stage">→</button>
        </div>

        <div className={styles.progress} aria-label="Reaction stages">
          {REACTION_STAGES.map((item, index) => (
            <button
              className={styles.progressButton}
              data-active={index === stage}
              data-complete={index < stage}
              type="button"
              key={item.id}
              onClick={() => goToStage(index)}
              aria-label={`Go to stage ${index + 1}: ${item.label}`}
              aria-current={index === stage ? "step" : undefined}
            >
              <span className={styles.progressDot}>{index + 1}</span>
            </button>
          ))}
        </div>

        <button className={styles.resetButton} type="button" onClick={reset}>Reset</button>
      </div>

      <p className="sr-only" aria-live="polite">
        Stage {stage + 1}: {current.title}. {current.diagramDescription}
      </p>

      <details className={styles.guide}>
        <summary>How to use this simulation</summary>
        <p>
          Select Reaction centre or Full molecule. Use Previous and Next to inspect each stage, or Play to run the sequence. Keep Electron arrows on to follow electron-pair movement. At the product stage, compare the mirror-related anti-addition products. Choose Reset to return to the reactants.
        </p>
      </details>
      <span className="sr-only">Text equation: {NET_EQUATION}</span>
    </div>
  );
}
