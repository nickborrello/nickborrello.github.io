import React, { useEffect, useRef, useState } from 'react';

/** Glyph pool for the decode pass — alphanumeric + NieR HUD marks. */
const GLYPHS = 'ABCDEFGHKMNPRSTUVWXYZ0123456789#%/\\<>[]{}=+*·◆■◇';

interface ScrambleTextProps {
  text: string;
  /** Total decode duration in ms (default 900 — slow enough to read). */
  duration?: number;
  /** Re-run the decode on downward passes only; scrolling up shows settled text. */
  replay?: boolean;
}

/**
 * ScrambleText
 * Decodes a short display string with a glyph-scramble when it enters
 * view — a terminal "boot" effect for major headings. Characters lock
 * left-to-right; the rest cycle glyphs.
 *
 * Layout safety: an invisible copy of the final text reserves exact
 * width/height; the animated layer is absolutely positioned over it,
 * so per-frame glyph churn can never shift surrounding content.
 *
 * Accessibility: real copy is always present in a visually hidden
 * span; both decorative layers are aria-hidden.
 *
 * Reduced motion: checked at mount AND on every `change` event of the
 * media query — enabling reduction mid-scramble cancels the RAF loop
 * immediately and shows final text.
 *
 * Print: the static copy is printed instead of the animated layer, so
 * saving mid-decode never captures scrambled glyphs.
 *
 * @example <ScrambleText text="Engineering history" />
 */
export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  duration = 900,
  replay = true,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);
  const [scrambling, setScrambling] = useState(false);

  // Keep visible text in sync if the copy ever changes.
  useEffect(() => {
    setDisplay(text);
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (
      media.matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return; // static final text renders (kept synced by the effect above)
    }

    let rafId = 0;
    let running = false;
    let decodedOnce = false;

    const stop = () => {
      cancelAnimationFrame(rafId);
      running = false;
      setScrambling(false);
      setDisplay(text);
    };

    const start = () => {
      decodedOnce = true;
      running = true;
      setScrambling(true);
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - t0) / duration, 1);
        // Quadratic hold keeps most glyphs scrambled until late…
        const lockCount = Math.floor(t * t * text.length);
        let out = text.slice(0, lockCount);
        for (let i = lockCount; i < text.length; i++) {
          const ch = text[i];
          out += /\s/.test(ch) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setDisplay(out);
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          stop(); // settle on final text
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    // Reduced-motion enabled mid-scramble must kill the RAF loop.
    const onMediaChange = () => {
      if (media.matches) stop();
    };
    media.addEventListener('change', onMediaChange);

    // Only decode on entries from BELOW the viewport (downward pass);
    // arriving from above shows already-decoded text.
    let leftFromBelow = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (running) return;
          if (leftFromBelow) {
            start();
          } else {
            decodedOnce = true;
            setScrambling(false);
            setDisplay(text);
          }
        } else if (replay) {
          // Fully scrolled out: re-arm for the next downward pass.
          cancelAnimationFrame(rafId);
          running = false;
          decodedOnce = false;
          setScrambling(false);
          setDisplay(text);
          leftFromBelow = entry.boundingClientRect.top >= 0;
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      media.removeEventListener('change', onMediaChange);
    };
  }, [text, duration, replay]);

  return (
    <span ref={ref} className="relative inline-block">
      <span className="sr-only">{text}</span>
      {/* Invisible copy reserves the final text's exact box so the
          animated layer can't cause layout shifts while decoding. */}
      <span aria-hidden="true" className="invisible print:visible">
        {text}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 print:hidden ${scrambling ? 'glitch-rgb' : ''}`}
      >
        {display}
      </span>
    </span>
  );
};
