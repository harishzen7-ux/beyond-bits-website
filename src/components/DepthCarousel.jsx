'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './DepthCarousel.css';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const wrap = (value, count) => ((value % count) + count) % count;

// Allow an outgoing card to fade on the near side before it wraps to the back.
const NEAR_SIDE = 0.7;

function MemberPortrait({ item, active, preload }) {
  const [failedImage, setFailedImage] = useState(null);

  if (item.image && failedImage !== item.image) {
    return (
      <img
        className="depth-carousel__image"
        src={item.image}
        alt={item.alt || ''}
        loading={active || preload ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onError={() => setFailedImage(item.image)}
      />
    );
  }

  return (
    <svg className="depth-carousel__placeholder" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="16" r="8" />
      <path d="M8 40c0-7 7-12 16-12s16 5 16 12" />
    </svg>
  );
}

export default function DepthCarousel({
  items = [],
  label = 'Student Team',
  cardWidth = 376,
  cardHeight = 476,
  radius = 22,
  tint = '#02060b',
  depth = 220,
  spread = 90,
  tilt = 12,
  tiltDirection = 'right',
  perspective = 1400,
  visibleCards = 4,
  falloff = 0.19,
  blur = 12,
  duration = 900,
  autoplay = false,
  autoplayDelay = 3200,
  initialIndex = 0,
  loop = true,
  showControls = true,
  showIndicators = true,
  onChange,
  onComplete,
  onPreviousAtStart,
  className = ''
}) {
  const count = items.length;
  const [active, setActive] = useState(initialIndex);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const cardsRef = useRef([]);
  const tweenRef = useRef(null);
  const positionRef = useRef(initialIndex);
  const targetRef = useRef(initialIndex);
  const scaleRef = useRef(1);
  const dragRef = useRef(null);
  const ignoreClickRef = useRef(false);
  const cancelTween = useCallback(() => {
    if (tweenRef.current !== null) window.cancelAnimationFrame(tweenRef.current);
    tweenRef.current = null;
  }, []);
  const direction = tiltDirection === 'left' ? -1 : 1;
  const rearCards = Math.max(0, Math.min(Math.floor(visibleCards) - 1, count - 1));
  const activeIndex = clamp(active, 0, Math.max(0, count - 1));
  const nextIndex = count > 1
    ? loop
      ? wrap(activeIndex + 1, count)
      : Math.min(activeIndex + 1, count - 1)
    : activeIndex;

  const draw = useCallback((position) => {
    const mobile = rootRef.current && rootRef.current.clientWidth <= 640;
    const blurStep = mobile ? 0 : 6;
    const maxBlur = mobile ? 0 : blur;
    cardsRef.current.slice(0, count).forEach((card, index) => {
      if (!card) return;
      let distance = index - position;

      if (loop && count > 1) {
        distance = wrap(distance, count);
        if (distance >= count - NEAR_SIDE) distance -= count;
      }

      const rear = Math.max(0, distance);
      const forward = Math.min(0, distance);
      const x = direction * spread * (rear + forward * 0.65);
      const y = -Math.min(rear, rearCards + 1) * 2;
      const z = -depth * rear;
      const rotation = direction * tilt * clamp(rear, 0, 1);
      const visibility = mobile
        ? clamp(1 - Math.abs(distance), 0, 1)
        : forward < 0
          ? clamp(1 + forward / NEAR_SIDE, 0, 1)
          : clamp(1 - (rear - rearCards), 0, 1);
      const wrapFade = loop && rear > count - 1
        ? clamp((count - NEAR_SIDE - rear) / (1 - NEAR_SIDE), 0, 1)
        : 1;
      const opacity = visibility * wrapFade;
      const captionOpacity = Math.max(0.08, 1 - rear * 0.85);
      const scale = scaleRef.current;
      const cardBlur = distance > 0
        ? Math.min(maxBlur, distance * blurStep) * scale
        : 0;

      card.style.transform =
        `translate(-50%, -50%) translate3d(${x * scale}px, ${y * scale}px, ${z * scale}px) rotateY(${rotation}deg) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.filter = cardBlur > 0 ? `blur(${cardBlur}px)` : 'none';
      card.style.zIndex = String(1000 - Math.round(distance * 100));
      card.style.pointerEvents = opacity > 0.2 && forward === 0 ? 'auto' : 'none';
      card.style.setProperty('--dc-caption-opacity', String(captionOpacity));
      card.style.setProperty('--dc-tint-opacity', String(clamp(rear * falloff * 0.55, 0, 0.42)));
    });
  }, [blur, count, depth, direction, falloff, loop, rearCards, spread, tilt]);

  useLayoutEffect(() => {
    const index = clamp(targetRef.current, 0, Math.max(0, count - 1));
    positionRef.current = targetRef.current = index;
    setActive(index);
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const { clientWidth: width, clientHeight: height } = stage;
      const rearReach = spread * rearCards;
      const compact = width < 640;
      const sideMargin = compact ? 28 : 130;
      const perspectiveFactor = perspective / (perspective + depth * rearCards);
      const farEdge = Math.max(cardWidth / 2, (cardWidth / 2 + rearReach) * perspectiveFactor);
      const widthNeeded = compact ? cardWidth / 2 + farEdge : farEdge * 2;
      scaleRef.current = clamp(Math.min(
        (width - sideMargin) / widthNeeded,
        (height - 36) / cardHeight
      ), 0.1, 1);
      stage.style.setProperty('--dc-anchor', '50%');
      draw(positionRef.current);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => {
      observer.disconnect();
      cancelTween();
    };
  }, [cancelTween, cardHeight, cardWidth, count, depth, direction, draw, perspective, rearCards, spread]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReducedMotion(query.matches);
      if (query.matches) {
        cancelTween();
        positionRef.current = targetRef.current;
        draw(positionRef.current);
      }
    };
    query.addEventListener('change', update);
    update();
    return () => query.removeEventListener('change', update);
  }, [cancelTween, draw]);

  const goTo = useCallback((requestedIndex, step = 0) => {
    if (count < 2) return;
    const index = loop ? wrap(requestedIndex, count) : clamp(requestedIndex, 0, count - 1);
    let delta = index - positionRef.current;

    if (loop) {
      delta = wrap(delta, count);
      if (delta > count / 2 || (delta === count / 2 && step < 0)) delta -= count;
    }

    cancelTween();
    const destination = positionRef.current + delta;
    const settle = () => {
      positionRef.current = index;
      draw(index);
    };

    const mobile = rootRef.current && rootRef.current.clientWidth <= 640;
    const transitionDuration = mobile ? Math.min(duration, 420) : duration;
    if (!reducedMotion && transitionDuration > 0 && Math.abs(delta) > 0.001) {
      const start = positionRef.current;
      const startedAt = performance.now();
      const frameInterval = mobile ? 1000 / 30 : 0;
      let lastDrawAt = startedAt - frameInterval;
      const animate = (now) => {
        const progress = clamp((now - startedAt) / transitionDuration, 0, 1);
        if (frameInterval > 0 && progress < 1 && now - lastDrawAt < frameInterval) {
          tweenRef.current = window.requestAnimationFrame(animate);
          return;
        }
        lastDrawAt = now;
        const easedProgress = mobile
          ? progress * progress * (3 - 2 * progress)
          : progress < 0.5
            ? 16 * progress * progress * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 5) / 2;
        positionRef.current = start + (destination - start) * easedProgress;
        draw(positionRef.current);
        if (progress < 1) {
          tweenRef.current = window.requestAnimationFrame(animate);
        } else {
          tweenRef.current = null;
          settle();
        }
      };
      tweenRef.current = window.requestAnimationFrame(animate);
    } else {
      settle();
    }

    if (index !== targetRef.current) {
      targetRef.current = index;
      setActive(index);
      const item = items[index];
      onChange?.(index, typeof item === 'string' ? { image: item, alt: '' } : item);
    }
  }, [cancelTween, count, draw, duration, items, loop, onChange, reducedMotion]);

  const move = useCallback((step) => {
    if (!loop && step < 0 && targetRef.current === 0) {
      onPreviousAtStart?.();
      return;
    }
    if (!loop && step > 0 && targetRef.current === count - 1) {
      onComplete?.();
      return;
    }
    goTo(targetRef.current + step, step);
  }, [count, goTo, loop, onComplete, onPreviousAtStart]);

  useEffect(() => {
    if (!autoplay || reducedMotion || count < 2) return;
    const root = rootRef.current;
    if (!root) return;

    let timer = 0;
    let isVisible = false;
    const delay = Math.max(autoplayDelay, 600);
    const hoverAvailable = window.matchMedia('(hover: hover)').matches;
    const clearTimer = () => {
      window.clearTimeout(timer);
      timer = 0;
    };
    const isPaused = () => (
      document.hidden
      || Boolean(dragRef.current)
      || (hoverAvailable && root.matches(':hover'))
      || root.contains(document.activeElement)
    );
    const scheduleNext = () => {
      clearTimer();
      if (!isVisible || isPaused()) return;

      timer = window.setTimeout(() => {
        timer = 0;
        if (isPaused()) {
          scheduleNext();
          return;
        }
        if (!loop && targetRef.current === count - 1 && !onComplete) return;
        move(1);
        scheduleNext();
      }, delay);
    };
    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        if (isVisible) scheduleNext();
        else clearTimer();
      }, { threshold: 0.25 });
    const handleVisibilityChange = () => {
      if (document.hidden) clearTimer();
      else scheduleNext();
    };

    const resumeWhenIdle = () => scheduleNext();
    const resumeAfterPointerUp = (event) => {
      if (root.contains(event.target)) resumeWhenIdle();
    };
    root.addEventListener('pointerenter', clearTimer);
    root.addEventListener('pointerleave', resumeWhenIdle);
    root.addEventListener('pointerdown', clearTimer);
    root.addEventListener('focusin', clearTimer);
    root.addEventListener('focusout', resumeWhenIdle);
    document.addEventListener('pointerup', resumeAfterPointerUp);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (observer) observer.observe(root);
    else {
      isVisible = true;
      scheduleNext();
    }

    return () => {
      clearTimer();
      observer?.disconnect();
      root.removeEventListener('pointerenter', clearTimer);
      root.removeEventListener('pointerleave', resumeWhenIdle);
      root.removeEventListener('pointerdown', clearTimer);
      root.removeEventListener('focusin', clearTimer);
      root.removeEventListener('focusout', resumeWhenIdle);
      document.removeEventListener('pointerup', resumeAfterPointerUp);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [activeIndex, autoplay, autoplayDelay, count, loop, move, onComplete, reducedMotion]);

  function handlePointerDown(event) {
    ignoreClickRef.current = false;
    if (count < 2 || !event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (event.buttons === 0 && event.pointerType === 'mouse') {
      dragRef.current = null;
      return;
    }
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) > 9 && Math.abs(dx) > Math.abs(dy)) {
      drag.moved = true;
      drag.start = positionRef.current;
      cancelTween();
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (drag.moved && !reducedMotion) {
      const stepWidth = Math.max(90, cardWidth * scaleRef.current * 0.65);
      const distance = clamp(-direction * dx / stepWidth, -0.85, 0.85);
      const position = drag.start + distance;
      positionRef.current = loop ? position : clamp(position, 0, count - 1);
      event.currentTarget.classList.add('is-dragging');
      draw(positionRef.current);
    }
  }

  function finishPointer(event) {
    const drag = dragRef.current;
    event.currentTarget.classList.remove('is-dragging');
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) return;
    ignoreClickRef.current = true;
    const dx = event.clientX - drag.x;
    if (event.type === 'pointerup' && Math.abs(dx) > 30) {
      move(dx * direction < 0 ? 1 : -1);
    } else {
      goTo(targetRef.current);
    }
  }

  function handleKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  if (count === 0) return null;

  return (
    <div
      className={`depth-carousel ${className}`.trim()}
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKey}
      style={{ '--dc-perspective': `${perspective}px`, '--dc-radius': `${radius}px`, '--dc-tint': tint }}
    >
      <div className="depth-carousel__viewport">
        <div
          className="depth-carousel__stage"
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          onPointerCancel={finishPointer}
          onLostPointerCapture={finishPointer}
          onPointerLeave={() => {
            if (!dragRef.current?.moved) dragRef.current = null;
          }}
        >
          {items.map((entry, index) => {
            const item = typeof entry === 'string' ? { image: entry } : entry;
            const hasCaption = Boolean(item.name || item.role || item.meta);

            return (
              <article
                key={item.id ?? index}
                ref={(element) => { cardsRef.current[index] = element; }}
                className={`depth-carousel__card${hasCaption ? ' depth-carousel__card--profile' : ''}`}
                style={{ width: cardWidth, height: cardHeight }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                aria-hidden={activeIndex !== index}
                onClick={() => {
                  if (!ignoreClickRef.current) goTo(index);
                }}
              >
                <div className="depth-carousel__portrait">
                  <MemberPortrait
                    item={item}
                    active={activeIndex === index}
                    preload={index === nextIndex}
                  />
                </div>
                {hasCaption && (
                  <div className="depth-carousel__caption">
                    {item.name && <h3>{item.name}</h3>}
                    {item.role && <p className="depth-carousel__role">{item.role}</p>}
                    {item.meta && <p className="depth-carousel__meta">{item.meta}</p>}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
      {showControls && count > 1 && (
        <div className="depth-carousel__controls">
          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              className={`depth-carousel__arrow depth-carousel__arrow--${step < 0 ? 'prev' : 'next'}`}
              aria-label={step < 0 ? 'Previous slide' : 'Next slide'}
              disabled={!loop && (
                step < 0
                  ? activeIndex === 0 && !onPreviousAtStart
                  : activeIndex === count - 1 && !onComplete
              )}
              onClick={() => move(step)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d={step < 0 ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6'} />
              </svg>
            </button>
          ))}
        </div>
      )}
      {showIndicators && count > 1 && (
        <div className="depth-carousel__dots" role="group" aria-label="Choose a slide">
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              className="depth-carousel__dot"
              aria-current={index === activeIndex ? 'true' : undefined}
              aria-label={`Go to ${item.name || item.alt || `slide ${index + 1}`}`}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
