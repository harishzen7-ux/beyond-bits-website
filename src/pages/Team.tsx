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
  const studentGroups = [
    { title: 'EXECUTIVES', members: students.slice(0, 8) },
    { title: 'CO-EXECUTIVES', members: students.slice(8) },
  ].filter((group) => group.members.length > 0);
  const studentCarouselRefs = React.useRef<Array<HTMLDivElement | null>>([]);

  const scrollStudentCarousel = (index: number, direction: -1 | 1) => {
    const carousel = studentCarouselRefs.current[index];
    carousel?.scrollBy({
      left: carousel.clientWidth * direction,
      behavior: 'smooth',
    });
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
          <div className="vision-horizon team-divider" aria-hidden="true" />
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

          <div className="grid grid-cols-1 items-stretch gap-[12px] lg:gap-md">
            {faculty.map((member) => (
              <article
                key={member.id}
                className="student-team-card faculty-team-card"
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`Photo of ${member.name}`}
                    className="student-team-card__photo faculty-team-card__photo"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`Photo placeholder for ${member.name}`}
                    className="student-team-card__photo student-team-card__photo--placeholder faculty-team-card__photo"
                  >
                    <UserPlaceholderIcon className="h-16 w-16" />
                  </div>
                )}
                <div className="student-team-card__details faculty-team-card__details">
                  <h3 className="font-headline text-title-lg">
                    {member.name}
                  </h3>
                  <p className="student-team-card__role font-label text-body-sm font-semibold">
                    {member.designation}, {member.department}
                  </p>
                  <p className="faculty-team-card__message font-body text-body-md text-on-surface-muted text-pretty">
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

          {studentGroups.map((group, index) => (
            <section
              key={group.title}
              className="student-team-group"
              aria-labelledby={`student-group-${index}`}
            >
              <div className="vision-horizon team-divider" aria-hidden="true" />
              <h3
                id={`student-group-${index}`}
                className="font-headline text-title-lg text-on-surface"
              >
                {group.title}
              </h3>
              <div className="student-carousel">
                <button
                  type="button"
                  className="student-carousel__nav student-carousel__nav--previous"
                  aria-label={`Scroll ${group.title} left`}
                  onClick={() => scrollStudentCarousel(index, -1)}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <div
                  className="student-carousel__track"
                  ref={(element) => {
                    studentCarouselRefs.current[index] = element;
                  }}
                >
                  {group.members.map((student) => (
                    <article
                      key={student.id}
                      className="student-team-card student-carousel__card"
                    >
                      {student.photo ? (
                        <img
                          src={student.photo}
                          alt={`Photo of ${student.name}`}
                          className="student-team-card__photo"
                        />
                      ) : (
                        <div
                          role="img"
                          aria-label={`Photo placeholder for ${student.name}`}
                          className="student-team-card__photo student-team-card__photo--placeholder"
                        >
                          <UserPlaceholderIcon />
                        </div>
                      )}
                      <div className="student-team-card__details">
                        <h4 className="font-headline text-title-md">
                          {student.name}
                        </h4>
                        <p className="student-team-card__role font-label text-body-sm font-semibold">
                          {student.role}
                        </p>
                        <p className="student-team-card__meta font-body text-body-sm">
                          {student.department} · {student.year}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
                <button
                  type="button"
                  className="student-carousel__nav student-carousel__nav--next"
                  aria-label={`Scroll ${group.title} right`}
                  onClick={() => scrollStudentCarousel(index, 1)}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
};
