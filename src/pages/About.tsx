import React, { useEffect, useRef, useState } from 'react';

const topics = [
  {
    id: 'why-we-started',
    title: 'Why We Started',
    description:
      'Curiosity deserves room to grow. Students often have ideas they want to explore but may struggle to find the space, guidance, or people to explore them with. We started BNB to give those ideas a place to take shape.',
  },
  {
    id: 'what-we-explore',
    title: 'What We Explore',
    description:
      'BNB brings together students interested in programming, artificial intelligence, quantum computing, cybersecurity, and emerging technologies. Members experiment with real tools, build projects, and exchange ideas as they learn together.',
  },
  {
    id: 'where-you-start',
    title: 'Where You Start',
    description:
      'Whether you’re taking your first step into tech or already exploring advanced concepts, BNB is a place to ask questions, contribute to projects, and discover what you’re capable of.',
  },
];

const introduction =
  'Beyond Bits (BNB) is a student-driven technical and research community at Rajalakshmi Engineering College. We started with one simple idea: learning should go beyond the classroom.';

const communityInvitation = [
  'If you love tech, this is a place where you can start, ask questions and grow.',
  'Whether you’re taking your first step into technology or already exploring advanced concepts, BNB gives you the opportunity to learn, contribute and discover what you’re capable of.',
];

export const About: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState(topics[0].id);
  const [hasEntered, setHasEntered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = topics.findIndex((topic) => topic.id === selectedTopic);
  const selected = topics[selectedIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let gestureTimeout: number | undefined;
    let pendingDirection = 0;
    let touchStartY: number | undefined;

    const changeTopic = (direction: number) => {
      setSelectedTopic((currentTopic) => {
        const currentIndex = topics.findIndex((topic) => topic.id === currentTopic);
        const nextIndex = Math.max(0, Math.min(topics.length - 1, currentIndex + direction));
        return topics[nextIndex].id;
      });
    };

    const queueTopicChange = (direction: number) => {
      pendingDirection = direction;
      window.clearTimeout(gestureTimeout);
      gestureTimeout = window.setTimeout(() => {
        changeTopic(pendingDirection);
        gestureTimeout = undefined;
      }, 220);
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) >= 20) {
        queueTopicChange(event.deltaY > 0 ? 1 : -1);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.changedTouches[0]?.clientY;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const endY = event.changedTouches[0]?.clientY;
      if (touchStartY !== undefined && endY !== undefined) {
        const distance = touchStartY - endY;
        if (Math.abs(distance) >= 40) {
          queueTopicChange(distance > 0 ? 1 : -1);
        }
      }
      touchStartY = undefined;
    };

    const handleTouchCancel = () => {
      touchStartY = undefined;
    };

    section.addEventListener('wheel', handleWheel, { passive: true });
    section.addEventListener('touchstart', handleTouchStart, { passive: true });
    section.addEventListener('touchend', handleTouchEnd, { passive: true });
    section.addEventListener('touchcancel', handleTouchCancel, { passive: true });

    return () => {
      window.clearTimeout(gestureTimeout);
      section.removeEventListener('wheel', handleWheel);
      section.removeEventListener('touchstart', handleTouchStart);
      section.removeEventListener('touchend', handleTouchEnd);
      section.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, []);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % topics.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + topics.length) % topics.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = topics.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      setSelectedTopic(topics[nextIndex].id);
      tabButtonsRef.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="inside-bnb"
      ref={sectionRef}
      className={`inside-section scroll-mt-32 bg-background border-b border-outline-subtle${hasEntered ? ' is-revealed' : ''}`}
    >
      <div className="fluid-container py-2xl md:py-4xl">
        <div className="inside-content">
          <div className="inside-heading mb-md">
            <p className="font-label text-label-sm uppercase inside-eyebrow">
              ABOUT BEYOND BITS
            </p>
            <h2 className="mt-sm font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Inside Beyond Bits
            </h2>
          </div>

          <p className="inside-intro mb-2xl max-w-4xl font-body text-body-lg text-on-surface-muted text-pretty">
            {introduction}
          </p>
          <div className="inside-tabs-layout">
            <div
              className="inside-tabs hidden lg:flex"
              role="tablist"
              aria-label="Inside Beyond Bits topics"
              aria-orientation="vertical"
            >
              <span
                className="inside-tab-indicator"
                aria-hidden="true"
                style={{ transform: `translateY(${selectedIndex * 68}px)` }}
              />
              {topics.map((topic, index) => (
                <button
                  key={topic.id}
                  ref={(element) => {
                    tabButtonsRef.current[index] = element;
                  }}
                  id={`inside-tab-${topic.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selectedTopic === topic.id}
                  aria-controls="inside-desktop-panel"
                  tabIndex={selectedTopic === topic.id ? 0 : -1}
                  className={`inside-tab${selectedTopic === topic.id ? ' is-active' : ''}`}
                  onClick={() => setSelectedTopic(topic.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {topic.title}
                </button>
              ))}
            </div>

            <div
              id="inside-desktop-panel"
              className="inside-desktop-panel hidden lg:flex"
              role="tabpanel"
              aria-labelledby={`inside-tab-${selected.id}`}
              tabIndex={0}
            >
              <div key={selected.id} className="inside-panel-copy">
                <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                  {selected.description}
                </p>
              </div>
            </div>

            <div className="inside-accordion lg:hidden">
              {topics.map((topic, index) => {
                const isActive = selectedTopic === topic.id;

                return (
                  <article key={topic.id} className={`inside-accordion-item${isActive ? ' is-active' : ''}`}>
                    <h3>
                      <button
                        type="button"
                        id={`inside-mobile-tab-${topic.id}`}
                        className="inside-accordion-trigger"
                        aria-expanded={isActive}
                        aria-controls={`inside-mobile-panel-${topic.id}`}
                        onClick={() => setSelectedTopic(topic.id)}
                      >
                        <span className="inside-accordion-index" aria-hidden="true">
                          0{index + 1}
                        </span>
                        <span>{topic.title}</span>
                        <span className="inside-accordion-icon" aria-hidden="true">
                          {isActive ? '−' : '+'}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`inside-mobile-panel-${topic.id}`}
                      className="inside-accordion-panel"
                      role="region"
                      aria-labelledby={`inside-mobile-tab-${topic.id}`}
                      hidden={!isActive}
                    >
                      {isActive && (
                        <p
                          key={topic.id}
                          className="inside-panel-copy font-body text-body-md text-on-surface-muted text-pretty"
                        >
                          {topic.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="inside-community-invitation mt-lg max-w-4xl flex flex-col gap-sm font-body text-body-md text-on-surface-muted text-pretty">
            {communityInvitation.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
