import React from 'react';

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

interface SectionHeadingProps {
  index: string;
  description: string;
  children: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ index, description, children }) => (
  <header className="vmo-heading">
    <p className="vmo-kicker">{index} / {description}</p>
    <h2 className="vmo-label">{children}</h2>
  </header>
);

export const VisionMission: React.FC = () => (
  <div className="vmo-experience">
    <section id="vision-mission" className="vision-section vmo-section">
      <div className="fluid-container vmo-container vision-container">
        <SectionHeading index="01" description="OUR NORTH STAR">
          Vision
        </SectionHeading>
        <p className="vision-statement vmo-copy-panel font-body text-pretty">
          {visionStatement}
        </p>
      </div>
    </section>

    <section className="mission-section vmo-section">
      <div className="fluid-container vmo-container mission-container">
        <SectionHeading index="02" description="HOW WE LEARN">
          Mission
        </SectionHeading>
        <div className="mission-grid">
          {missionStatements.map((statement) => (
            <p key={statement} className="mission-copy-line vmo-copy-panel font-body text-pretty">
              {statement}
            </p>
          ))}
        </div>
      </div>
    </section>

    <section className="objectives-section vmo-section">
      <div className="fluid-container vmo-container objectives-container">
        <SectionHeading index="03" description="WHAT WE DO">
          Objectives
        </SectionHeading>
        <ol className="objectives-list">
          {objectives.map((objective, index) => (
            <li key={objective} className="objective-row">
              <span className="objective-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="font-body text-on-surface-muted text-pretty">
                {objective}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </div>
);
