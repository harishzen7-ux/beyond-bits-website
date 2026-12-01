import React, { useEffect, useRef } from 'react';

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

export const VisionMission: React.FC = () => {
  const missionSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = missionSectionRef.current;
    if (!section) return;

    const statements = Array.from(section.querySelectorAll<HTMLElement>('[data-mission-reveal]'));

    if (typeof IntersectionObserver === 'undefined') {
      statements.forEach((statement) => statement.classList.add('is-visible'));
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
      { threshold: 0.18 },
    );

    statements.forEach((statement) => observer.observe(statement));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        id="vision-mission"
        className="scroll-mt-32 vision-section bg-background border-b border-outline-subtle"
      >
        <div className="fluid-container vision-container">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Vision
          </h2>
          <div className="vision-statement">
            <span className="vision-rule" aria-hidden="true" />
            <p className="font-body text-on-surface text-pretty">
              To build an active, inclusive and innovation-driven student community that develops Quantum Computing competence, creative problem-solving, teamwork and readiness for future academic and career opportunities.
            </p>
          </div>
        </div>
      </section>

      <section
        ref={missionSectionRef}
        className="mission-section bg-background border-b border-outline-subtle"
      >
        <div className="fluid-container mission-container">
          <h2 className="mb-xl font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Mission
          </h2>
          <ul className="mission-grid">
            {missionStatements.map((statement, index) => (
              <li
                key={statement}
                className="mission-item"
                data-mission-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                  {statement}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="objectives-section bg-background">
        <div className="fluid-container objectives-container">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Objectives
          </h2>
          <ul className="objectives-list">
            {objectives.map((objective) => (
              <li key={objective} className="objective-row">
                <span className="objective-marker" aria-hidden="true" />
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  {objective}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
