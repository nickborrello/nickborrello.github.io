import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  /** Additional classes applied to the wrapper (layout classes live here). */
  className?: string;
  /** Entrance stagger in ms. Keep sibling totals ≤ ~300ms. */
  delay?: number;
  /** Rendered element type — use 'li' inside lists to stay valid HTML. */
  as?: React.ElementType;
  /**
   * Replay the entrance on every downward pass. Scrolling up into view
   * always shows content already settled (default true).
   */
  replay?: boolean;
}

/** Share of the block on screen before its entrance plays. */
const ENTER_RATIO = 0.12;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * - shown:    at rest, fully visible. The default.
 * - armed:    hidden just below the viewport, about to be scrolled to.
 * - entering: playing the entrance animation.
 */
type Phase = 'shown' | 'armed' | 'entering';

/**
 * Reveal
 * Scroll-triggered entrance wrapper using transform / opacity only.
 *
 * Content is visible by default, so printing, saving as PDF and
 * capturing the full page work without scrolling. It is hidden only
 * while the reader is scrolling and the block sits just below the
 * viewport, so the entrance never blinks out something already on
 * screen.
 *
 * - Print and reduced motion: the `reveal-armed` style does not apply,
 *   so content is never hidden, whatever phase it is in.
 * - Missing IntersectionObserver support: content stays visible.
 * - Keyboard focus entering an armed wrapper shows it instantly
 *   (focus outlines are suppressed by ancestor opacity otherwise).
 *
 * @example
 * <Reveal delay={i * 60}>…</Reveal>
 * <Reveal><h2><ScrambleText text="…" /></h2></Reveal>
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
  replay = true,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>('shown');

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      typeof IntersectionObserver === 'undefined' ||
      prefersReducedMotion()
    ) {
      return;
    }

    let scrolled = false;
    let near = false;

    // Hide the block only while it is entirely below the viewport.
    const arm = () => {
      if (
        scrolled &&
        near &&
        el.getBoundingClientRect().top >= window.innerHeight
      ) {
        setPhase('armed');
      }
    };

    // Tracks blocks within half a screen below the viewport.
    const approach = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) arm();
        else setPhase((p) => (p === 'armed' ? 'shown' : p));
      },
      { rootMargin: '0px 0px 50% 0px' },
    );

    const entry = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          arm(); // left the screen: re-arm if it left downwards
        } else if (e.intersectionRatio >= ENTER_RATIO) {
          setPhase((p) => (p === 'armed' ? 'entering' : p));
          if (!replay) stop();
        }
      },
      { threshold: [0, ENTER_RATIO] },
    );

    // Nothing is hidden until the reader starts scrolling.
    const onFirstScroll = () => {
      scrolled = true;
      arm();
    };

    const stop = () => {
      approach.disconnect();
      entry.disconnect();
      window.removeEventListener('scroll', onFirstScroll);
    };

    window.addEventListener('scroll', onFirstScroll, {
      passive: true,
      once: true,
    });
    approach.observe(el);
    entry.observe(el);
    return stop;
  }, [replay]);

  const phaseClass =
    phase === 'armed' ? 'reveal-armed' : phase === 'entering' ? 'rise-in' : '';

  return (
    <Tag
      ref={ref}
      onAnimationEnd={(e: React.AnimationEvent) => {
        // React animation events bubble — ignore descendants' animations.
        if (e.target !== e.currentTarget) return;
        setPhase('shown');
      }}
      // Fast keyboard users can tab into an armed wrapper before
      // scrolling reaches it; reveal instantly (and skip the entrance
      // flourish) so focus is always visible.
      onFocusCapture={() => setPhase('shown')}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
      className={`${phaseClass} ${className}`.trim() || undefined}
    >
      {children}
    </Tag>
  );
};
