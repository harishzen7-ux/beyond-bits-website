import React, { useEffect, useRef } from 'react';

const visionStatement = 'Build a student community where anyone curious about quantum computing and next gen tech can get started and find people to explore it with.';

const missionStatements = [
  'Help students learn quantum computing through peer-led workshops, hands-on experiments, and team projects.',
];

const objectives = [
  'Run beginner-friendly workshops and regular meetups where members can learn from one another.',
  'Bring students from different disciplines together to work on quantum computing projects.',
  'Give members opportunities to lead sessions, mentor beginners, and organise club events.',
  'Showcase student work through demos and support teams entering hackathons and quantum computing challenges.',
  'Connect members with researchers and other student clubs through guest talks, joint workshops, and project feedback.',
];

interface CopyProps {
  text: string;
  className: string;
}

const Copy: React.FC<CopyProps> = ({ text, className }) => (
  <p className={className}>{text}</p>
);

interface RailConnector {
  element: HTMLElement;
  top: number;
  hasEndpointDot: boolean;
}

export const VisionMission: React.FC = () => {
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const experience = experienceRef.current;
    if (!experience) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connectors: RailConnector[] = [];
    let frame = 0;
    let active = true;

    const measure = () => {
      connectors.length = 0;
      experience.querySelectorAll<HTMLElement>(
        '.vision-statement, .mission-copy-line, .objective-row',
      ).forEach((element) => {
        const bounds = element.getBoundingClientRect();
        const hasEndpointDot = element.classList.contains('objective-row');
        const pseudoTop = hasEndpointDot
          ? bounds.height / 2
          : Number.parseFloat(window.getComputedStyle(element, '::before').top) || 0;

        connectors.push({
          element,
          top: bounds.top + window.scrollY + pseudoTop,
          hasEndpointDot,
        });
      });
    };

    const update = () => {
      frame = 0;
      if (!active) return;

      if (reducedMotion.matches) {
        experience.style.setProperty('--vmo-progress', '0');
        connectors.forEach(({ element, hasEndpointDot }) => {
          element.style.setProperty('--vmo-connector-opacity', '0.42');
          element.style.setProperty('--vmo-connector-glow', '2px');
          if (hasEndpointDot) {
            element.style.setProperty('--vmo-endpoint-glow', '2px');
          }
        });
        return;
      }

      const viewportHeight = window.innerHeight;
      const bounds = experience.getBoundingClientRect();
      const progress = Math.min(1, Math.max(
        0,
        (viewportHeight - bounds.top) / Math.max(1, viewportHeight + bounds.height),
      ));
      experience.style.setProperty('--vmo-progress', String(progress));

      const railTipTop = bounds.top + window.scrollY + progress * bounds.height;
      const rampDistance = Math.max(48, viewportHeight * 0.06);
      connectors.forEach(({ element, top, hasEndpointDot }) => {
        const amount = Math.min(1, Math.max(0, 1 - (top - railTipTop) / rampDistance));
        const eased = amount * amount * (3 - 2 * amount);
        element.style.setProperty('--vmo-connector-opacity', String(0.42 + eased * 0.58));
        element.style.setProperty('--vmo-connector-glow', `${2 + eased * 10}px`);
        if (hasEndpointDot) {
          element.style.setProperty('--vmo-endpoint-glow', `${2 + eased * 10}px`);
        }
      });
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const handleResize = () => {
      measure();
      scheduleUpdate();
    };
    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(handleResize);

    resizeObserver?.observe(experience);
    experience.querySelectorAll<HTMLElement>(
      '.vision-statement, .mission-copy-line, .objective-row',
    ).forEach((element) => resizeObserver?.observe(element));
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize);
    reducedMotion.addEventListener('change', scheduleUpdate);
    measure();
    update();
    void document.fonts.ready.then(() => {
      if (active) handleResize();
    });

    return () => {
      active = false;
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      reducedMotion.removeEventListener('change', scheduleUpdate);
    };
  }, []);

  return (
  <div className="vmo-experience" ref={experienceRef}>
    <div className="vmo-progress" aria-hidden="true">
      <span className="vmo-progress__fill" />
    </div>
    <section id="vision-mission" className="vision-section vmo-section">
      <div className="fluid-container vision-container">
        <h2 className="vmo-label">
          <span className="vmo-node" aria-hidden="true" />
          VISION
        </h2>
        <Copy
          text={visionStatement}
          className="vision-statement font-display text-on-surface text-pretty"
        />
        <div className="vision-horizon" aria-hidden="true" />
      </div>
    </section>

    <section className="mission-section vmo-section">
      <div className="fluid-container mission-container">
        <div className="mission-layout">
          <div className="mission-copy">
            <h2 className="vmo-label">
              <span className="vmo-node" aria-hidden="true" />
              MISSION
            </h2>
            <div className="mission-grid">
              {missionStatements.map((statement) => (
                <Copy
                  key={statement}
                  text={statement}
                  className="mission-copy-line font-body text-body-lg text-on-surface-muted text-pretty"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="vision-horizon mission-horizon" aria-hidden="true" />
      </div>
    </section>

    <section className="objectives-section vmo-section">
      <div className="fluid-container objectives-container">
        <h2 className="vmo-label">
          <span className="vmo-node" aria-hidden="true" />
          OBJECTIVES
        </h2>
        <ol className="objectives-list">
          {objectives.map((objective, index) => (
            <li key={objective} className="objective-row">
              <span className="objective-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {objective}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </div>
  );
};
