import React, { useEffect, useRef, useState } from 'react';
import { ParticleSequence } from '../components/ParticleSequence';
import Particles from '../components/Particles';

interface HomeProps {
  introDocked: boolean;
  onIntroDocked: () => void;
  children: React.ReactNode;
}

interface AmbientParticlesProps {
  intro?: boolean;
}

const clampProgress = (value: number) => (
  Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0
);

const AmbientParticles: React.FC<AmbientParticlesProps> = ({ intro = true }) => (
  <Particles
    particleColors={['#4143ff', '#7da5ff', '#000389']}
    particleCount={100}
    particleSpread={7}
    speed={0.10}
    particleBaseSize={75}
    glow={1.00}
    twinkle={0.75}
    moveParticlesOnHover
    hoverEffect="parallax"
    sizeRandomness={1}
    shape="circle"
    depthOfField={0}
    connections={false}
    connectionDistance={110}
    particleHoverFactor={1}
    hoverRadius={140}
    drift="none"
    driftSpeed={1}
    alphaParticles={false}
    disableRotation={false}
    cameraDistance={20}
    variation={0}
    opacity={1}
    clickBurst
    intro={intro}
    lightMode={false}
  />
);

export const Home: React.FC<HomeProps> = ({ introDocked, onIntroDocked, children }) => {
  const readingSectionRef = useRef<HTMLElement>(null);
  const questionParagraphRef = useRef<HTMLParagraphElement>(null);
  const questionRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const readingProgressRef = useRef<HTMLSpanElement>(null);
  const [focusedQuestion, setFocusedQuestion] = useState(-1);

  useEffect(() => {
    const section = readingSectionRef.current;
    const region = section?.parentElement;
    if (!region) return;

    const sections = Array.from(region.querySelectorAll<HTMLElement>('section'));
    sections.forEach((item) => item.classList.add('section-fade-up'));

    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    sections.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = readingSectionRef.current;
    if (!section) return;

    const revealTargets = Array.from(
      section.querySelectorAll<HTMLElement>('[data-reading-reveal]'),
    );

    if (typeof IntersectionObserver === 'undefined') {
      revealTargets.forEach((target) => target.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let animationFrame = 0;

    const updateReadingProgress = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const section = readingSectionRef.current;
        if (!section) return;

        const bounds = section.getBoundingClientRect();
        const scrollRange = Math.max(1, section.offsetHeight + window.innerHeight);
        const progress = clampProgress((window.innerHeight - bounds.top) / scrollRange);
        readingProgressRef.current?.style.setProperty('transform', `scaleY(${progress})`);

        const questions = questionParagraphRef.current;
        if (!questions) return;

        const questionBounds = questions.getBoundingClientRect();
        const focusLine = window.innerHeight * 0.48;

        if (questionBounds.top > focusLine) {
          setFocusedQuestion(-1);
          return;
        }

        if (questionBounds.bottom < focusLine) {
          setFocusedQuestion(1);
          return;
        }

        let closestQuestion = -1;
        let closestDistance = Number.POSITIVE_INFINITY;
        questionRefs.current.forEach((question, index) => {
          if (!question) return;
          const questionCenter = question.getBoundingClientRect().top
            + question.getBoundingClientRect().height / 2;
          const distance = Math.abs(questionCenter - focusLine);
          if (distance < closestDistance) {
            closestQuestion = index;
            closestDistance = distance;
          }
        });

        if (closestQuestion >= 0) setFocusedQuestion(closestQuestion);
      });
    };

    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('resize', updateReadingProgress);
    updateReadingProgress();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', updateReadingProgress);
      window.removeEventListener('resize', updateReadingProgress);
    };
  }, []);

  return (
    <>
      <ParticleSequence onDocked={onIntroDocked}>
        {introDocked && (
          <div className="particle-hero-background" aria-hidden="true">
            <AmbientParticles intro={false} />
          </div>
        )}
        <div className="fluid-container particle-hero-inner pt-lg md:pt-xl pb-lg md:pb-2xl">
          <div className="hero-meta mb-2xl flex flex-wrap items-center justify-between gap-sm border-b border-outline-subtle pb-md">
            <span>STUDENT-LED QUANTUM COMPUTING CLUB</span>
            <span className="hero-meta__secondary">RAJALAKSHMI ENGINEERING COLLEGE</span>
            <span className="hero-meta__secondary">CHENNAI, INDIA</span>
          </div>

          <h1 className="hero-display mb-3xl text-on-surface">
            <span>SHAPE</span>
            <span>WHAT&apos;S NEXT</span>
          </h1>

          <div className="mt-16 md:mt-[120px] lg:mt-[160px] flex flex-col">
            <div className="flex flex-wrap items-center gap-sm">
              <a
                href="#learning-path"
                data-particle-discover
                className="discover-button"
              >
                <span className="discover-button__label font-label text-label-lg">Discover BNB</span>
                <span className="discover-button__icon" aria-hidden="true">
                  <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path
                      d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </a>
            </div>

            <p className="hero-description mt-[40px] font-body text-body-md text-on-surface-muted max-w-[640px] text-pretty">
              A student community exploring quantum computing<br className="hidden md:block" />
              {' '}through ideas, experiments, and collaboration.
            </p>
          </div>
        </div>
      </ParticleSequence>

      <div className="homepage-particle-region">
        <div className="homepage-particle-layer" aria-hidden="true">
          <AmbientParticles />
        </div>

        <section
          id="learning-path"
          ref={readingSectionRef}
          className="known-section bg-background border-b border-outline-subtle"
        >
          <div className="fluid-container py-2xl md:py-4xl">
            <div className="known-reading-layout">
              <div className="known-progress-track hidden lg:block" aria-hidden="true">
                <span
                  ref={readingProgressRef}
                  className="known-progress-fill"
                />
              </div>

              <div className="known-copy">
                <div className="known-heading">
                  <p className="font-label text-label-sm uppercase inside-eyebrow">
                    WELCOME TO BNB
                  </p>
                  <h2 className="mt-sm font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                    Beyond the Known
                  </h2>
                </div>

                <p
                  className="known-reveal known-opening font-body text-body-lg text-on-surface-muted text-pretty"
                  data-reading-reveal
                >
                  Every technology we use today began with someone questioning what already existed.
                </p>

                <p
                  ref={questionParagraphRef}
                  className="known-reveal known-questions font-headline text-on-surface text-pretty"
                  data-reading-reveal
                >
                  <span
                    ref={(element) => {
                      questionRefs.current[0] = element;
                    }}
                    className={`known-question${focusedQuestion === 0 ? ' is-focused' : ''}`}
                  >
                    What if computing could work very differently?
                  </span>
                  {' '}
                  <span
                    ref={(element) => {
                      questionRefs.current[1] = element;
                    }}
                    className={`known-question${focusedQuestion === 1 ? ' is-focused' : ''}`}
                  >
                    What if the limits we know today were only the beginning of something bigger?
                  </span>
                </p>

                <p
                  className="known-reveal known-story known-club-intro font-body text-body-lg text-pretty"
                  data-reading-reveal
                >
                  That’s the question behind the foundation of{' '}<span className="known-club-intro__highlight">Beyond Bits (BNB)</span>, the student-led quantum computing club at <span className="known-club-intro__highlight">Rajalakshmi Engineering College</span>.
                </p>

                <div
                  className="known-journey known-reveal"
                  data-reading-reveal
                >
                  <article className="known-journey__card">
                    <p className="known-journey__step font-label">01 / CURIOSITY</p>
                    <div className="known-journey__content">
                      <h3 className="known-journey__title font-headline">Explore what&apos;s next</h3>
                      <p className="known-journey__copy font-body text-pretty">
                        It&apos;s a place for anyone who wants to broaden their skill set by exploring emerging technologies that may play a major role in the near future.
                      </p>
                    </div>
                  </article>

                  <article className="known-journey__card known-journey__card--featured">
                    <p className="known-journey__step font-label">02 / EXPERIMENT</p>
                    <div className="known-journey__content">
                      <h3 className="known-journey__title font-headline">Learn by building</h3>
                      <p className="known-journey__copy font-body text-pretty">
                        We start with small experiments. Build a circuit with one qubit, measure it, and see what happens when you run it again. Change a gate and see how the results shift. Those simple experiments give us something concrete to talk about when we get to bigger ideas like superposition and entanglement.
                      </p>
                    </div>
                  </article>

                  <article className="known-journey__card">
                    <p className="known-journey__step font-label">03 / PERSPECTIVE</p>
                    <div className="known-journey__content">
                      <h3 className="known-journey__title font-headline">Connect the dots</h3>
                      <p className="known-journey__copy font-body text-pretty">
                        From there, we ask what quantum computers might be useful for, where classical methods still work best, and how the two can work together.
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {children}
      </div>
    </>
  );
};
