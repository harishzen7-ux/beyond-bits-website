import React, { useEffect, useRef } from 'react';

const visionStatement = 'To build an active, inclusive and innovation-driven student community that develops Quantum Computing competence, creative problem-solving, teamwork and readiness for future academic and career opportunities.';

const missionStatements = [
  'Organize meaningful technical events, workshops, seminars and peer-learning sessions.',
  'Provide practical exposure to relevant tools, technologies and real-world problem-solving methods.',
  'Encourage interdisciplinary collaboration, student projects and participation in competitions.',
  'Develop communication, leadership, event-management and teamwork skills alongside technical knowledge.',
];

const objectives = [
  'Strengthen students’ technical and Quantum Computing foundations through structured, beginner-friendly learning opportunities.',
  'Promote innovation, critical thinking and project-based learning.',
  'Create opportunities for students to demonstrate their skills through contests, presentations and showcases.',
  'Connect students with faculty members, alumni, industry professionals and technical communities where feasible.',
  'Maintain a supportive and accessible environment for students with different experience levels.',
];

interface RevealLine {
  group: string;
  top: number;
  words: HTMLSpanElement[];
}

interface ObjectiveRow {
  element: HTMLLIElement;
  top: number;
  number: HTMLElement | null;
  numberTop: number;
}

interface RevealCopyProps {
  group: string;
  text: string;
  className: string;
}

const RevealCopy: React.FC<RevealCopyProps> = ({ group, text, className }) => {
  const words = text.split(' ');

  return (
    <p className={className} data-vmo-copy={group}>
      {words.map((word, index) => (
        <React.Fragment key={`${group}-${index}`}>
          <span
            className="vmo-copy-word"
            data-vmo-word
            data-vmo-word-key={`${group}-${index}`}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </p>
  );
};

export const VisionMission: React.FC = () => {
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const experience = experienceRef.current;
    if (!experience) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealedWords = new Set<string>();
    const revealedObjectives = new WeakSet<HTMLElement>();
    const revealedObjectiveNumbers = new WeakSet<HTMLElement>();
    const revealLines: RevealLine[] = [];
    const objectiveRows: ObjectiveRow[] = [];
    const artElements = Array.from(
      experience.querySelectorAll<HTMLElement>('[data-vmo-art]'),
    );
    const artTriggers = Array.from(
      experience.querySelectorAll<HTMLElement>('[data-vmo-art-trigger]'),
    );
    const checkpointNodes = Array.from(
      experience.querySelectorAll<HTMLElement>('.vmo-node'),
    );
    let frame = 0;
    let displayedProgress: number | null = null;
    let lastProgressFrameTime: number | null = null;
    let active = true;

    const measure = () => {
      revealLines.length = 0;
      experience.querySelectorAll<HTMLSpanElement>('[data-vmo-word]').forEach((word) => {
        const group = word.closest<HTMLElement>('[data-vmo-copy]')?.dataset.vmoCopy;
        if (!group) return;

        const documentTop = word.getBoundingClientRect().top + window.scrollY;
        const previousLine = revealLines[revealLines.length - 1];
        if (previousLine && previousLine.group === group
          && Math.abs(previousLine.top - documentTop) < 1.5) {
          previousLine.words.push(word);
          return;
        }

        revealLines.push({ group, top: documentTop, words: [word] });
      });

      revealLines.forEach((line) => {
        if (line.words.some((word) => revealedWords.has(word.dataset.vmoWordKey || ''))) {
          line.words.forEach((word) => {
            const key = word.dataset.vmoWordKey;
            if (key) revealedWords.add(key);
          });
        }
      });

      objectiveRows.length = 0;
      experience.querySelectorAll<HTMLLIElement>('.objective-row').forEach((element) => {
        const rowBounds = element.getBoundingClientRect();
        const number = element.querySelector<HTMLElement>('.objective-number');
        const numberBounds = number?.getBoundingClientRect();
        objectiveRows.push({
          element,
          top: rowBounds.top + window.scrollY,
          number,
          numberTop: numberBounds
            ? numberBounds.top + window.scrollY + numberBounds.height / 2
            : rowBounds.top + window.scrollY,
        });
      });
    };

    const showEverything = () => {
      experience.querySelectorAll<HTMLElement>('.vmo-copy-word').forEach((element) => {
        element.style.opacity = '1';
      });
      experience.querySelectorAll<HTMLElement>('.objective-row').forEach((element) => {
        element.style.setProperty('--vmo-row-text-opacity', '1');
        element.style.setProperty('--vmo-branch-opacity', '0.35');
        element.style.setProperty('--vmo-endpoint-opacity', '0.55');
        element.style.setProperty('--vmo-branch-glow', '2.5px');
        element.style.setProperty('--vmo-number-glow', '6px');
      });
      artElements.forEach((element) => {
        element.style.opacity = element.dataset.vmoArt === 'vision' ? '0.38' : '0.34';
      });
      artTriggers.forEach((element) => element.classList.add('is-entered'));
    };

    const update = () => {
      frame = 0;
      if (!active) return;

      const viewportHeight = window.innerHeight;
      const experienceBounds = experience.getBoundingClientRect();
      const targetProgress = Math.min(
        1,
        Math.max(0, (viewportHeight - experienceBounds.top) / (viewportHeight + experienceBounds.height)),
      );
      const currentTime = performance.now();
      if (displayedProgress === null || reducedMotion.matches) {
        displayedProgress = targetProgress;
        lastProgressFrameTime = currentTime;
      } else {
        const elapsed = lastProgressFrameTime === null
          ? 16
          : Math.max(0, currentTime - lastProgressFrameTime);
        const easing = 1 - Math.exp(-elapsed / 110);
        displayedProgress += (targetProgress - displayedProgress) * easing;
        lastProgressFrameTime = currentTime;
        if (Math.abs(targetProgress - displayedProgress) < 0.001) {
          displayedProgress = targetProgress;
        }
      }
      experience.style.setProperty('--vmo-progress', `${displayedProgress * 100}%`);

      const progressTipTop = experienceBounds.top + window.scrollY
        + displayedProgress * experienceBounds.height;
      const revealDistance = Math.max(72, viewportHeight * 0.12);
      const getTipProgress = (targetTop: number) => {
        const distance = targetTop - progressTipTop;
        const linearProgress = Math.min(1, Math.max(0, 1 - distance / revealDistance));
        return linearProgress * linearProgress * (3 - 2 * linearProgress);
      };

      checkpointNodes.forEach((node) => {
        const documentTop = node.getBoundingClientRect().top + window.scrollY;
        const progress = getTipProgress(documentTop);
        node.style.setProperty('--vmo-checkpoint-opacity', String(0.35 + progress * 0.65));
      });

      if (reducedMotion.matches) {
        showEverything();
        return;
      }

      const artProgress = new Map<string, number[]>();

      revealLines.forEach((line) => {
        const group = line.group === 'vision' ? 'vision' : 'mission';
        const isRevealed = line.words.some((word) => (
          revealedWords.has(word.dataset.vmoWordKey || '')
        ));
        let progress = getTipProgress(line.top);

        if (isRevealed || line.top <= progressTipTop) {
          line.words.forEach((word) => {
            const key = word.dataset.vmoWordKey;
            if (key) revealedWords.add(key);
          });
          progress = 1;
        }

        const opacity = 0.5 + progress * 0.5;
        line.words.forEach((word) => {
          word.style.opacity = String(opacity);
        });
        const groupProgress = artProgress.get(group) || [];
        groupProgress.push(progress);
        artProgress.set(group, groupProgress);
      });

      objectiveRows.forEach(({ element, top, number, numberTop }) => {
        let progress = getTipProgress(top);
        if (revealedObjectives.has(element) || top <= progressTipTop) {
          revealedObjectives.add(element);
          progress = 1;
        }

        let numberProgress = getTipProgress(numberTop);
        if (number && (revealedObjectiveNumbers.has(number) || numberTop <= progressTipTop)) {
          revealedObjectiveNumbers.add(number);
          numberProgress = 1;
        }

        element.style.setProperty(
          '--vmo-row-text-opacity',
          String(0.5 + progress * 0.5),
        );
        element.style.setProperty('--vmo-branch-opacity', String(0.12 + progress * 0.38));
        element.style.setProperty('--vmo-endpoint-opacity', String(0.24 + progress * 0.5));
        element.style.setProperty('--vmo-branch-glow', `${progress * 2.5}px`);
        element.style.setProperty('--vmo-number-glow', `${numberProgress * 6}px`);
      });

      artElements.forEach((element) => {
        const values = artProgress.get(element.dataset.vmoArt || '') || [];
        const progress = values.length
          ? values.reduce((total, value) => total + value, 0) / values.length
          : 0;
        element.style.opacity = String(
          element.dataset.vmoArt === 'vision'
            ? 0.12 + progress * 0.38
            : 0.08 + progress * 0.34,
        );
      });

      artTriggers.forEach((element) => {
        if (element.classList.contains('is-entered')) return;
        const bounds = element.getBoundingClientRect();
        if (bounds.top <= viewportHeight * 0.9 && bounds.bottom > 0) {
          element.classList.add('is-entered');
        }
      });

      if (!reducedMotion.matches && Math.abs(targetProgress - displayedProgress) >= 0.001) {
        frame = window.requestAnimationFrame(update);
      }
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
    if (resizeObserver) {
      resizeObserver.observe(experience);
      experience.querySelectorAll<HTMLElement>('[data-vmo-copy], .objective-row')
        .forEach((element) => resizeObserver.observe(element));
    }

    const handleMotionChange = () => scheduleUpdate();
    reducedMotion.addEventListener('change', handleMotionChange);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize);
    measure();
    update();
    void document.fonts.ready.then(() => {
      if (active) handleResize();
    });

    return () => {
      active = false;
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      reducedMotion.removeEventListener('change', handleMotionChange);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="vmo-experience" ref={experienceRef}>
      <div className="vmo-progress" aria-hidden="true">
        <span className="vmo-progress__fill" />
      </div>
      <section
        id="vision-mission"
        className="vision-section vmo-section"
        data-vmo-art-trigger
      >
        <div className="fluid-container vision-container">
          <h2 className="vmo-label">
            <span className="vmo-node" aria-hidden="true" />
            VISION
          </h2>
          <RevealCopy
            group="vision"
            text={visionStatement}
            className="vision-statement font-display text-on-surface text-pretty"
          />
          <div className="vision-horizon" data-vmo-art="vision" aria-hidden="true" />
        </div>
      </section>

      <section
        className="mission-section vmo-section"
        data-vmo-art-trigger
      >
        <div className="fluid-container mission-container">
          <div className="mission-layout">
            <div className="mission-copy">
              <h2 className="vmo-label">
                <span className="vmo-node" aria-hidden="true" />
                MISSION
              </h2>
              <div className="mission-grid">
                {missionStatements.map((statement, index) => (
                  <RevealCopy
                    key={statement}
                    group={`mission-${index}`}
                    text={statement}
                    className="mission-copy-line font-body text-body-lg text-on-surface-muted text-pretty"
                  />
                ))}
              </div>
            </div>
          </div>
          <div
            className="vision-horizon mission-horizon"
            data-vmo-art="mission"
            aria-hidden="true"
          />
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
