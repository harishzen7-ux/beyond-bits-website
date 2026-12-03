import React from 'react';
import teamData from '../data/team.json';
import DepthCarousel from '../components/DepthCarousel';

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
    { title: 'ENTANGLERS', members: students.slice(8) },
  ].filter((group) => group.members.length > 0);
  const [activeGroupIndex, setActiveGroupIndex] = React.useState(0);
  const [initialSlide, setInitialSlide] = React.useState(0);
  const [groupMenuOpen, setGroupMenuOpen] = React.useState(false);
  const [studentSectionCentered, setStudentSectionCentered] = React.useState(false);
  const studentSectionRef = React.useRef<HTMLElement>(null);
  const groupTriggerRef = React.useRef<HTMLButtonElement>(null);
  const activeGroup = studentGroups[activeGroupIndex];
  const otherGroup = studentGroups.find((_, index) => index !== activeGroupIndex);

  React.useEffect(() => {
    const section = studentSectionRef.current;
    if (!section) return;

    let animationFrame = 0;
    const updateCenteredState = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect();
        const sectionCenter = bounds.top + bounds.height / 2;
        const viewportCenter = window.innerHeight / 2;
        const tolerance = Math.min(140, window.innerHeight * 0.18);
        setStudentSectionCentered(Math.abs(sectionCenter - viewportCenter) <= tolerance);
      });
    };

    window.addEventListener('scroll', updateCenteredState, { passive: true });
    window.addEventListener('resize', updateCenteredState);
    updateCenteredState();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', updateCenteredState);
      window.removeEventListener('resize', updateCenteredState);
    };
  }, []);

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
      <section
        ref={studentSectionRef}
        className="team-student-section bg-background"
      >
        <div className="fluid-container py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Student Team
          </h2>

          <div className="student-team-groups">
            {activeGroup && (
              <section
                className="student-team-group"
                aria-labelledby={`student-group-${activeGroupIndex}`}
              >
                <div className="vision-horizon team-divider" aria-hidden="true" />
                <div
                  className="student-team-group__switcher"
                  onKeyDown={(event) => {
                    if (event.key !== 'Escape') return;
                    setGroupMenuOpen(false);
                    groupTriggerRef.current?.focus();
                  }}
                  onMouseEnter={() => setGroupMenuOpen(true)}
                  onMouseLeave={() => setGroupMenuOpen(false)}
                  onFocus={() => setGroupMenuOpen(true)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setGroupMenuOpen(false);
                    }
                  }}
                >
                  <h3
                    id={`student-group-${activeGroupIndex}`}
                    className="font-headline text-title-lg text-on-surface"
                  >
                    <button
                      ref={groupTriggerRef}
                      type="button"
                      className="student-team-group__trigger"
                      aria-expanded={groupMenuOpen}
                      aria-controls="student-team-group-menu"
                      onClick={() => setGroupMenuOpen(true)}
                    >
                      {activeGroup.title}
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="m5 7.5 5 5 5-5" />
                      </svg>
                    </button>
                  </h3>
                  {otherGroup && groupMenuOpen && (
                    <div
                      id="student-team-group-menu"
                      className="student-team-group__menu"
                      role="group"
                      aria-label="Switch student team group"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveGroupIndex((index) => (index + 1) % studentGroups.length);
                          setInitialSlide(0);
                          setGroupMenuOpen(false);
                        }}
                      >
                        {otherGroup.title}
                      </button>
                    </div>
                  )}
                </div>
                <DepthCarousel
                  key={activeGroup.title}
                  label={activeGroup.title}
                  initialIndex={initialSlide}
                  autoplay={studentSectionCentered}
                  autoplayDelay={4000}
                  loop={false}
                  onComplete={studentGroups.length > 1
                    ? () => {
                      setActiveGroupIndex((index) => (index + 1) % studentGroups.length);
                      setInitialSlide(0);
                      setGroupMenuOpen(false);
                    }
                    : undefined}
                  onPreviousAtStart={activeGroupIndex > 0
                    ? () => {
                      setActiveGroupIndex((index) => index - 1);
                      setInitialSlide(studentGroups[activeGroupIndex - 1].members.length - 1);
                      setGroupMenuOpen(false);
                    }
                    : undefined}
                  items={activeGroup.members.map((student) => ({
                    id: student.id,
                    image: student.photo ?? undefined,
                    alt: `Photo of ${student.name}`,
                    name: student.name,
                    role: student.role,
                    meta: `${student.department} · ${student.year}`,
                  }))}
                />
              </section>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
