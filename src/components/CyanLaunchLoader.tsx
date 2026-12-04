"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type CyanLaunchLoaderProps = {
  onRevealStart?: () => void;
  onComplete?: () => void;
};

const letters = "LAUNCHING".split("");
const revealOrder = [0, 3, 6, 5, 2, 1, 7, 4, 8];
const exitOrder = [6, 7, 5, 4, 1, 3, 2, 0, 8];

export default function CyanLaunchLoader({
  onRevealStart,
  onComplete,
}: CyanLaunchLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);
  const notified = useRef(false);
  const revealStarted = useRef(false);
  const collapseFinished = useRef(false);
  const completionTimer = useRef<number | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;
    const startedAt = performance.now();
    const frameInterval = window.matchMedia("(max-width: 640px)").matches ? 1000 / 30 : 0;
    let lastProgressUpdate = startedAt - frameInterval;
    const stopProgress = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
    };
    const updateProgress = (now: number) => {
      const fraction = Math.min(1, Math.max(0, (now - startedAt) / 1450));
      if (fraction >= 1 || now - lastProgressUpdate >= frameInterval) {
        setProgress(Math.round(100 * fraction));
        lastProgressUpdate = now;
      }
      if (fraction < 1) frame = window.requestAnimationFrame(updateProgress);
      else frame = null;
    };
    const handlePreferenceChange = () => {
      if (preference.matches) {
        stopProgress();
        setFinished(true);
      }
    };

    if (preference.matches) setFinished(true);
    else frame = window.requestAnimationFrame(updateProgress);
    preference.addEventListener("change", handlePreferenceChange);
    return () => {
      stopProgress();
      preference.removeEventListener("change", handlePreferenceChange);
      if (completionTimer.current !== null) {
        window.clearTimeout(completionTimer.current);
        completionTimer.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (finished && !notified.current) {
      notified.current = true;
      onComplete?.();
    }
  }, [finished, onComplete]);

  if (finished) return null;

  return (
    <div className="cyan-launch" role="status" aria-label="Launching">
      <style>{styles}</style>
      <div
        className="cyan-launch__panel"
        aria-hidden="true"
        onAnimationStart={(event) => {
          const revealAnimation = event.animationName === "cyan-launch-collapse"
            || event.animationName === "cyan-launch-phone-fade";
          if (revealAnimation && !revealStarted.current) {
            revealStarted.current = true;
            onRevealStart?.();
          }
        }}
        onAnimationEnd={(event) => {
          const revealAnimation = event.animationName === "cyan-launch-collapse"
            || event.animationName === "cyan-launch-phone-fade";
          if (!revealAnimation || collapseFinished.current) return;
          collapseFinished.current = true;
          completionTimer.current = window.setTimeout(() => {
            completionTimer.current = null;
            setFinished(true);
          }, 300);
        }}
      />
      <div className="cyan-launch__boundary" aria-hidden="true" />

      <div className="cyan-launch__row" aria-hidden="true">
        <div className="cyan-launch__title">
          {letters.map((letter, index) => (
            <span
              key={index}
              style={{
                "--appear": `${420 + revealOrder.indexOf(index) * 96}ms`,
                "--depart": `${1350 + exitOrder.indexOf(index) * 90}ms`,
              } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </div>
        <span className="cyan-launch__mark"><i /></span>
        <span className="cyan-launch__count">{progress}</span>
      </div>
    </div>
  );
}

const styles = `
  @font-face {
    font-family: "Cyan Launch Display";
    src: url("data:font/woff;base64,d09GRgABAAAAAAR4AAoAAAAABsQAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABPUy8yAAADhAAAADAAAABgSB1E8GNtYXAAAAO0AAAAUgAAAGoBEAITZ2x5ZgAAAPQAAAHnAAADqMC8LDVoZWFkAAADHAAAADYAAAA2L4EmRGhoZWEAAANkAAAAHwAAACQFfAImaG10eAAAA1QAAAANAAAAKAI/AABsb2NhAAAC9AAAACgAAAAoB6cIk21heHAAAALcAAAAGAAAACAAFwAZbmFtZQAABAgAAABjAAAAuAvxIAtwb3N0AAAEbAAAAAwAAAAgAAMAAHicZZKts5tAFMXvhWnTj3ltthmayuwgYjOTYfIkEvnkk09eGYmsREauRCKRyMhK/gQkElkR9vVeFl43bTYK7j2/wzkLCPwLINzBOwB1VDrSBsnygzE3/GJ5+xEe+P1Jb1WcxFG8Oar4jLuzaY1p26A+n8envsef+AHQ24GEJeWsNE+SbSloxjwoxoy8ua8yx9IRS6tjcoxWmvBALOxWnoiq3K7zisDb+jz5lRPLmZyYcGcbzG4dpvbqzap7QpyIo5nxPCyQ4tmuLxdb+94+CWUjkCRUcdHNkF/4eOt+449xuHeUyKCOGBLpug6gaSwYHIyxawPh2+SKdZc8V3qPsdqqUPyIFaSWI22Ixpoo2Nn2igfb/pPrxBHKtcTHykGksbtvZn0pK3GYiA8hcKgCegWpGYmaLGdsT6Xx0/3ODG5iymrRiFb85yLL0mmkqdjNs/pSi0afpv1dQ5wd6v1SEjKSpCXexMKW+HLr/On1QtRqsrqdLo01AViDQA5VYm8aEQLvbn6Bb16/bvPErl3BbvfQuo7zbFo3lUd+Lz65NYzxxZYBvEIZFIbj9Bp74DwjcXja/43iNMfDQSxxMIdJQ5p2RF2aDmSaS/WfV/ed+7n/DUuYll3NN0C8ik9xzncAuwr+AGHv7ioAeJxjYGRgYBBmEGdgZgABJgY0AAAE5gAxAAAAAAAPACkAPQBYAG4AiwChALYA1QDoAQcBKQFAAV0BfQGPAbMB1AABAAAAAQAA++jvVV8PPPUAAwPoAAAAAOc1cSIAAAAA5zVxIgAAAAACAAMgAAAAAwACAAAAAAAAeJxjsmcgCgAAChEAQgAAAHicY2BkYGCu+r+MgYHJnoGBwZ6JgQEoggIYAUvdAqgAeJxjYGYyZ5zAwMrAwkAYMCJz7IEASBkwhDJX/V/GwMBcxRCFUMOsACSAGADKEgWWeJxjYGBgYmBgYAZiESDJCKZZGMKAtAAQgsQtGRwZnBk8GXwY/BhC//8HihiARdxhIv9v/j/4/yADw/+t/3f+Xwc2AwS4GGCAjYGVgQMAHisTGQAAeJxjYGBgZXBiYGZgZOFkYGSQYWCAspkY+IA8CJuZQYlBC8pmQVLDBhT1AcJEhlKGPIZkhgwGBQYXhkyGYoYChhygaCVDEEMqQzpQFsQrQlGJqk6XwZBBj8EArwoUswAqNBgRAHicY2BmwAsAAH0ABA==") format("woff");
    font-display: block;
  }

  .cyan-launch {
    --black: #000;
    --white: #f4faff;
    --cyan: #00CCFF;
    --iris-x: 64%;
    --iris-y: 46.8%;
    position: fixed;
    inset: 0;
    z-index: 1000;
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    overscroll-behavior: none;
    touch-action: none;
    isolation: isolate;
    color: var(--white);
    font-family: "Cyan Launch Display", ui-monospace, monospace;
  }

  .cyan-launch__panel {
    position: absolute;
    inset: 0;
    background: var(--black);
    clip-path: circle(150vmax at var(--iris-x) var(--iris-y));
    animation: cyan-launch-collapse 1300ms 2600ms cubic-bezier(.42, 0, .58, 1) forwards;
    will-change: clip-path;
  }

  .cyan-launch__boundary {
    position: absolute;
    top: var(--iris-y);
    left: var(--iris-x);
    width: 300vmax;
    height: 300vmax;
    border: max(1px, .08vmin) solid rgba(37, 99, 235, .55);
    border-radius: 50%;
    box-shadow: 0 0 18px rgba(37, 99, 235, .34), inset 0 0 10px rgba(37, 99, 235, .08);
    opacity: 0;
    pointer-events: none;
    transform: translate(-50%, -50%);
    animation:
      cyan-launch-boundary-scale 1300ms 2600ms cubic-bezier(.42, 0, .58, 1) forwards,
      cyan-launch-boundary-glow 1300ms 2600ms ease-in-out forwards;
    will-change: transform, opacity;
  }

  .cyan-launch__row {
    position: absolute;
    inset: 46.8% 2.5% auto 3.6%;
    display: grid;
    grid-template-columns: 58% 13% 1fr;
    align-items: center;
    transform: translateY(-50%);
    font-size: min(8.3vw, 16svh);
    line-height: .98;
    white-space: nowrap;
  }

  .cyan-launch__title { display: flex; }
  .cyan-launch__title, .cyan-launch__count {
    font-family: "Lexend", sans-serif;
    font-weight: 500;
    letter-spacing: -.02em;
  }

  .cyan-launch__title span {
    display: inline-block;
    opacity: 0;
    animation: cyan-launch-in 330ms var(--appear) ease-out forwards,
      cyan-launch-out 430ms var(--depart) ease-in forwards;
  }

  .cyan-launch__count {
    justify-self: end;
    opacity: 0;
    animation: cyan-launch-in 190ms 480ms ease-out forwards,
    cyan-launch-out 380ms 1850ms ease-in forwards;
  }

  .cyan-launch__mark {
    position: relative;
    display: grid;
    place-items: center;
    justify-self: center;
    width: .68em;
    height: .68em;
    opacity: 0;
    animation: cyan-launch-in 460ms 610ms ease-out forwards,
      cyan-launch-out 500ms 3250ms ease-in forwards;
  }

  .cyan-launch__mark::before {
    content: "";
    position: absolute;
    width: .62em;
    height: .62em;
    border: max(1px, .03em) solid rgba(0, 204, 255, .16);
    border-top-color: var(--cyan);
    border-right-color: rgba(0, 204, 255, .72);
    border-bottom-color: rgba(0, 204, 255, .4);
    border-radius: 50%;
    box-shadow: 0 0 .1em rgba(0, 204, 255, .18);
    pointer-events: none;
    animation: cyan-launch-spin 900ms linear infinite;
  }

  .cyan-launch__mark i {
    z-index: 1;
    width: .08em;
    height: .08em;
    border-radius: 50%;
    background: var(--white);
    box-shadow:
      0 0 .04em .01em rgba(244, 250, 255, .55),
      0 0 .12em .025em rgba(0, 204, 255, .42),
      0 0 .24em .04em rgba(0, 204, 255, .22);
  }

  @keyframes cyan-launch-in { from { opacity: 0; } to { opacity: 1; } }
  @keyframes cyan-launch-out { from { opacity: 1; } to { opacity: 0; } }
  @keyframes cyan-launch-spin { to { transform: rotate(360deg); } }
  @keyframes cyan-launch-collapse {
    from { clip-path: circle(150vmax at var(--iris-x) var(--iris-y)); }
    to { clip-path: circle(0vmax at var(--iris-x) var(--iris-y)); }
  }
  @keyframes cyan-launch-boundary-scale {
    from { transform: translate(-50%, -50%) scale(1); }
    to { transform: translate(-50%, -50%) scale(0); }
  }
  @keyframes cyan-launch-boundary-glow {
    0%, 100% { opacity: 0; }
    16% { opacity: .4; }
    48% { opacity: .55; }
    82% { opacity: .36; }
  }

  @media (max-width: 540px) {
    .cyan-launch__row { inset-inline: 4%; grid-template-columns: 60% 12% 1fr; }
  }

  @media (max-width: 640px) {
    .cyan-launch__panel {
      clip-path: none;
      animation: cyan-launch-phone-fade 260ms 2600ms ease-out forwards;
      will-change: opacity;
    }

    .cyan-launch__row {
      animation: cyan-launch-phone-content-exit 180ms 2600ms ease-out forwards;
    }

    .cyan-launch__boundary {
      display: none;
      animation: none;
    }

    @keyframes cyan-launch-phone-fade {
      from { opacity: 1; }
      to { opacity: 0; }
    }

    @keyframes cyan-launch-phone-content-exit {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cyan-launch { display: none; }
  }
`;
