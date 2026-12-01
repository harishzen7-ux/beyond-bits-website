import React from 'react';
import teamData from '../data/team.json';

interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  message: string;
  photo: string | null;
}

interface StudentMember {
  id: string;
  name: string;
  role: string;
  department: string;
  year: string;
  photo: string | null;
}

export const Team: React.FC = () => {
  const { faculty, students } = teamData as {
    faculty: FacultyMember[];
    students: StudentMember[];
  };

  const UserPlaceholderIcon: React.FC<{ className?: string }> = ({ className = 'w-[48px] h-[48px]' }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--bnb-body-text)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
    </svg>
  );

  return (
    <>
      {/* 1. Page Intro */}
      <section id="team" className="scroll-mt-32 bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-sm">
          <p className="font-label text-label-sm uppercase text-accent">
            THE PEOPLE BEHIND BNB
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Our Team
          </h2>
        </div>
      </section>

      {/* 2. Faculty Coordinators */}
      <section className="team-faculty-section bg-background border-b border-outline-subtle">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Faculty Coordinators
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-[12px] lg:gap-md">
            {faculty.map((member) => (
              <article
                key={member.id}
                className="flex flex-col md:flex-row items-start gap-md h-full p-md md:p-[20px] rounded bg-surface border border-outline"
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`Photo of ${member.name}`}
                    className="w-[120px] h-[120px] shrink-0 rounded-md object-cover border border-outline-subtle"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`Photo placeholder for ${member.name}`}
                    className="w-[120px] h-[120px] shrink-0 rounded-md flex items-center justify-center border border-outline-subtle bg-surface"
                  >
                    <UserPlaceholderIcon />
                  </div>
                )}
                <div className="flex flex-col gap-xs">
                  <h3 className="font-headline text-title-lg text-accent">
                    {member.name}
                  </h3>
                  <p className="font-label text-body-sm font-semibold text-accent">
                    {member.designation}, {member.department}
                  </p>
                  <p className="font-body text-body-md italic text-on-surface-muted text-pretty">
                    {member.message}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Student Team */}
      <section className="team-student-section bg-background">
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Student Team
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 items-stretch gap-[12px] lg:gap-md">
            {students.map((student) => (
              <article
                key={student.id}
                className="flex flex-col items-center text-center gap-sm h-full p-md md:p-[20px] rounded bg-surface border border-outline"
              >
                {student.photo ? (
                  <img
                    src={student.photo}
                    alt={`Photo of ${student.name}`}
                    className="w-full aspect-square rounded object-cover border border-outline-subtle"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`Photo placeholder for ${student.name}`}
                    className="w-full aspect-square rounded flex items-center justify-center border border-outline-subtle bg-surface"
                  >
                    <UserPlaceholderIcon />
                  </div>
                )}
                <div className="flex flex-col gap-xs">
                  <h3 className="font-headline text-title-md text-accent">
                    {student.name}
                  </h3>
                  <p className="font-label text-body-sm font-semibold text-accent">
                    {student.role}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {student.department} · {student.year}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
