import React from 'react';

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="scroll-mt-32 min-h-screen bg-background border-b border-outline-subtle">
        <div className="fluid-container pt-lg md:pt-xl pb-lg md:pb-2xl">
          <div className="hero-meta mb-2xl flex flex-wrap items-center justify-between gap-sm border-b border-outline-subtle pb-md">
            <span><span className="hero-meta-dot" aria-hidden="true"></span> STUDENT-LED QUANTUM COMPUTING CLUB</span>
            <span>RAJALAKSHMI ENGINEERING COLLEGE</span>
            <span>CHENNAI, INDIA</span>
          </div>

          <h1 className="hero-display mb-3xl text-on-surface">
            <span>SHAPE</span>
            <span>WHAT&apos;S NEXT</span>
          </h1>

          <div className="mt-[200px] flex flex-col">
            <div className="flex flex-wrap items-center gap-sm">
              <a
                href="#about"
                className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-full bg-primary text-on-primary hover:bg-interactive active:bg-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Explore the Club <span aria-hidden="true">→</span></span>
              </a>
              <a
                href="#team"
                className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-full bg-transparent text-button-outline-text border border-button-outline hover:bg-surface hover:border-interactive hover:text-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Meet the Team</span>
              </a>
            </div>

            <p className="mt-[50px] font-body text-body-md text-on-surface-muted max-w-[640px] text-pretty">
              A student community exploring quantum computing<br className="hidden md:block" />
              {' '}through ideas, experiments, and collaboration.
            </p>
          </div>

        </div>
      </section>

      {/* Welcome & 3-Step Learning Path Section */}
      <section id="learning-path" className="bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
          {/* Left: Welcome Copy */}
          <div className="lg:col-span-6 flex flex-col gap-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Welcome to Beyond Bits
            </h2>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Welcome to Beyond Bits (BNB), the Quantum Computing Club of Rajalakshmi Engineering College. We&apos;re a student-led community where you can explore questions like these through discussion, hands-on experiments, and collaborative projects.
            </p>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Whether you&apos;re hearing about qubits for the first time or already building quantum circuits, there&apos;s room to ask questions, test ideas, and share what you learn.
            </p>
          </div>

          {/* Right: 3-Step Learning Path */}
          <div className="lg:col-span-6 flex flex-col gap-sm md:gap-[12px]">
            {/* Step 01 */}
            <article className="flex flex-col gap-xs p-md rounded bg-surface border border-outline">
              <header className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                  <span className="font-label text-label-sm">01</span>
                </span>
                <h3 className="font-headline text-title-lg text-accent">Basics</h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Start with the basics of qubits, superposition, and entanglement.
                </p>
              </div>
            </article>

            {/* Step 02 */}
            <article className="flex flex-col gap-xs p-md rounded bg-surface border border-outline">
              <header className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                  <span className="font-label text-label-sm">02</span>
                </span>
                <h3 className="font-headline text-title-lg text-accent">Circuits</h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Then build simple circuits, run them on simulators, and compare what you predicted with what you observed.
                </p>
              </div>
            </article>

            {/* Step 03 */}
            <article className="flex flex-col gap-xs p-md rounded bg-surface border border-outline">
              <header className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                  <span className="font-label text-label-sm">03</span>
                </span>
                <h3 className="font-headline text-title-lg text-accent">Algorithms &amp; research</h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  As you build confidence, you can explore quantum algorithms and take on research-oriented projects with fellow students.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Explore the Club Section */}
      <section className="bg-background">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Explore the club
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-md">
            {/* Card 1: About Us */}
            <a
              href="#about"
              className="group flex flex-col justify-start gap-sm min-h-[44px] h-full p-md md:p-[20px] rounded bg-surface border border-outline hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <header className="flex items-center justify-between gap-md">
                <h3 className="font-headline text-title-lg text-accent">About Us</h3>
                <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">arrow_forward</span>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  We founded BNB to give students a place to learn quantum computing together, get guidance as they explore it, and work on projects that put theory into practice.
                </p>
              </div>
            </a>

            {/* Card 2: Vision & Mission */}
            <a
              href="#vision-mission"
              className="group flex flex-col justify-start gap-sm min-h-[44px] h-full p-md md:p-[20px] rounded bg-surface border border-outline hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <header className="flex items-center justify-between gap-md">
                <h3 className="font-headline text-title-lg text-accent">Vision &amp; Mission</h3>
                <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">arrow_forward</span>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  To build an active, inclusive and innovation-driven student community that develops Quantum Computing competence, creative problem-solving, teamwork and readiness for future academic and career opportunities.
                </p>
              </div>
            </a>

            {/* Card 3: Team */}
            <a
              href="#team"
              className="group flex flex-col justify-start gap-sm min-h-[44px] h-full p-md md:p-[20px] rounded bg-surface border border-outline hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <header className="flex items-center justify-between gap-md">
                <h3 className="font-headline text-title-lg text-accent">Team</h3>
                <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">arrow_forward</span>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Meet the Faculty Coordinators who guide the club and the Student Team who run it.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
