import React from 'react';

export const VisionMission: React.FC = () => {
  return (
    <>
      {/* 1. Page Intro */}
      <section id="vision-mission" className="scroll-mt-32 bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-sm">
          <p className="font-label text-label-sm uppercase text-accent">
            OUR DIRECTION
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Vision &amp; Mission
          </h2>
        </div>
      </section>

      {/* 2. Vision */}
      <section className="bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl">
          <article className="rounded bg-surface text-on-surface p-[20px] lg:p-xl flex flex-col gap-md">
            <p className="font-label text-label-sm uppercase text-on-surface-muted">
              VISION
            </p>
            <p className="font-body text-title-lg font-semibold text-on-surface text-pretty">
              To build an active, inclusive and innovation-driven student community that develops Quantum Computing competence, creative problem-solving, teamwork and readiness for future academic and career opportunities.
            </p>
          </article>
        </div>
      </section>

      {/* 3. Mission */}
      <section className="bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Mission
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-sm md:gap-[12px]">
            {/* Mission 01 */}
            <article className="flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">01</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Organize quantum computing workshops, seminars, technical events, and peer-learning sessions.
              </p>
            </article>

            {/* Mission 02 */}
            <article className="flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">02</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Give students hands-on experience with quantum circuit simulators and quantum algorithms.
              </p>
            </article>

            {/* Mission 03 */}
            <article className="flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">03</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Support collaboration on quantum computing projects and participation in relevant competitions.
              </p>
            </article>

            {/* Mission 04 */}
            <article className="flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">04</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Develop communication, leadership, event-management, and teamwork skills through quantum computing activities.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Objectives */}
      <section className="bg-background">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Objectives
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 items-stretch gap-sm md:gap-[12px]">
            {/* Objective 01 */}
            <article className="lg:col-span-2 flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">01</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Strengthen students&apos; quantum computing foundations through structured, beginner-friendly learning.
              </p>
            </article>

            {/* Objective 02 */}
            <article className="lg:col-span-2 flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">02</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Develop critical thinking through quantum circuit experiments and project-based learning.
              </p>
            </article>

            {/* Objective 03 */}
            <article className="lg:col-span-2 flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">03</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Give students opportunities to present quantum computing projects through contests, presentations, and showcases.
              </p>
            </article>

            {/* Objective 04 */}
            <article className="lg:col-span-3 flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">04</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Connect students with faculty, alumni, industry professionals, and quantum computing communities where feasible.
              </p>
            </article>

            {/* Objective 05 */}
            <article className="lg:col-span-3 flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">05</span>
              </span>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Maintain an accessible, supportive learning environment for students at different experience levels.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};
