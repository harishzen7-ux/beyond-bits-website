import React from 'react';

export const About: React.FC = () => {
  return (
    <>
      {/* 1. Page Header / Intro Section */}
      <section id="about" className="scroll-mt-32 bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <div className="flex flex-col gap-sm">
            <p className="font-label text-label-sm uppercase text-accent">
              ABOUT BEYOND BITS
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              About Us
            </h2>
          </div>

          <article className="p-md md:p-[20px] rounded bg-surface border border-outline">
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Beyond Bits (BNB) is a student-led quantum computing club at Rajalakshmi Engineering College. We founded BNB to give students a place to learn quantum computing together, get guidance as they explore it, and work on projects that put theory into practice.
            </p>
          </article>
        </div>
      </section>

      {/* 2. Core Focus Section */}
      <section className="bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-md text-on-surface text-balance">
            What We Focus On
          </h2>

          <article className="p-md md:p-[20px] rounded bg-surface border border-outline">
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Our focus spans the fundamentals of qubits and measurement, the design of quantum circuits, and the ideas behind quantum algorithms. We encourage members to ask questions, test their understanding through simulations, and document what they learn so others can build on it.
            </p>
          </article>

          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-md">
            {/* Pillar 01 */}
            <article className="flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">01</span>
              </span>
              <h3 className="font-headline text-title-md font-extrabold text-accent">
                Qubits &amp; Measurement
              </h3>
            </article>

            {/* Pillar 02 */}
            <article className="flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">02</span>
              </span>
              <h3 className="font-headline text-title-md font-extrabold text-accent">
                Quantum Circuits
              </h3>
            </article>

            {/* Pillar 03 */}
            <article className="flex flex-col items-start gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                <span className="font-label text-label-sm">03</span>
              </span>
              <h3 className="font-headline text-title-md font-extrabold text-accent">
                Quantum Algorithms
              </h3>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Interdisciplinary Approach Section */}
      <section className="bg-background">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-on-surface text-balance">
              Interdisciplinary Learning
            </h2>
            <article className="p-md md:p-[20px] rounded bg-surface border border-outline">
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Quantum computing brings together ideas from physics, mathematics, and computer science. By exploring those ideas through small experiments and peer discussion, students can build the confidence to read research, evaluate claims about quantum computing, and pursue questions of their own.
              </p>
            </article>
          </div>

          {/* Right Column: 3 Stacked Discipline Cards */}
          <div className="lg:col-span-5 flex flex-col gap-sm md:gap-[12px]">
            {/* Discipline 1 */}
            <article className="flex items-center gap-md p-md rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-full bg-secondary text-on-secondary tabular-nums shrink-0">
                <span className="font-label text-label-sm">01</span>
              </span>
              <h3 className="font-headline text-title-md font-extrabold text-accent">
                Physics
              </h3>
            </article>

            {/* Discipline 2 */}
            <article className="flex items-center gap-md p-md rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-full bg-secondary text-on-secondary tabular-nums shrink-0">
                <span className="font-label text-label-sm">02</span>
              </span>
              <h3 className="font-headline text-title-md font-extrabold text-accent">
                Mathematics
              </h3>
            </article>

            {/* Discipline 3 */}
            <article className="flex items-center gap-md p-md rounded bg-surface border border-outline">
              <span className="inline-flex items-center justify-center px-sm py-xs rounded-full bg-secondary text-on-secondary tabular-nums shrink-0">
                <span className="font-label text-label-sm">03</span>
              </span>
              <h3 className="font-headline text-title-md font-extrabold text-accent">
                Computer Science
              </h3>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};
