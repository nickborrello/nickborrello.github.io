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
   * Replay the entrance on downward passes: content resets once fully
   * scrolled out, and boots back in next time it's entered while
   * scrolling DOWN. Scrolling up into view shows it instantly,
   * already settled (default true).
   */
  replay?: boolean;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveal
 * Scroll-triggered entrance wrapper using transform / opacity /
 * clip-path only. Content always stays in the accessibility tree;
 * the hidden pre-reveal state is purely presentational.
 *
 * - Reduced motion or missing IntersectionObserver support: content
 *   renders immediately, never hidden, no animation classes applied.
 * - Keyboard focus entering a hidden wrapper reveals it instantly
 *   (focus outlines are suppressed by ancestor opacity otherwise).
 * - The fallback timer exists ONLY until the observer delivers its
 *   first callback; it disconnects the observer when it fires so it
 *   never defeats scroll-triggered reveals.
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
  // Start visible when motion is reduced or observation is unsupported.
  const [revealed, setRevealed] = useState(
    () =>
      typeof IntersectionObserver === 'undefined' || prefersReducedMotion(),
  );
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === 'undefined' ||
      prefersReducedMotion()
    ) {
      setRevealed(true);
      return;
    }

    // Which side of the viewport did the element leave from? Only
    // re-entries from BELOW (a downward pass) play the entrance;
    // arriving from above (scrolling up) shows content settled.
    let leftFromBelow = true;

    let fallback = window.setTimeout(() => {
      setRevealed(true);
      observer.disconnect();
    }, 3000);

    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(fallback);

        if (entry.isIntersecting) {
          if (leftFromBelow) {
            // Downward pass: run the entrance.
            setAnimated(true);
            setRevealed(true);
          } else {
            // Upward pass: arrive settled, no boot flourish.
            setAnimated(false);
            setRevealed(true);
          }
          if (!replay) observer.disconnect();
        } else {
          if (replay) {
            // Fully scrolled out: re-arm for the next downward pass.
            setRevealed(false);
            setAnimated(false);
          }
          leftFromBelow = entry.boundingClientRect.top >= 0;
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [replay]);

  const entrance = revealed && animated ? 'rise-in' : '';

  return (
    <Tag
      ref={ref}
      onAnimationEnd={(e: React.AnimationEvent) => {
        // React animation events bubble — ignore descendants' animations.
        if (e.target !== e.currentTarget) return;
        setAnimated(false);
      }}
      // Fast keyboard users can tab into an unrevealed wrapper before
      // scrolling reaches it; reveal instantly (and skip the entrance
      // flourish) so focus is always visible.
      onFocusCapture={() => setRevealed(true)}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
      className={`${entrance} ${revealed ? '' : 'opacity-0'} ${className}`.trim() || undefined}
    >
      {children}
    </Tag>
  );
};
