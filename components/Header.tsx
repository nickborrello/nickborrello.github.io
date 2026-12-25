import React, { useEffect, useState } from 'react';
import { USER_INFO, RESUME_URL } from '../data';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
];

export const Header: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const lastLinkId = NAV_LINKS[NAV_LINKS.length - 1].href.slice(1);
    const inBand = new Set<string>();

    const sync = () => {
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.find((s) => inBand.has(s.id))?.id ?? '';
      setActiveId(atBottom ? lastLinkId : current);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.isIntersecting ? inBand.add(e.target.id) : inBand.delete(e.target.id)
        );
        sync();
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-blue px-5 text-white sm:px-10 lg:px-16 print:static">
      <div className="mx-auto flex max-w-[77.5rem] flex-wrap items-center justify-between gap-x-8 py-1 md:py-3">
        <a href="#top" className="inline-flex min-h-11 items-center text-lg font-bold">
          {USER_INFO.name}
        </a>
        <nav
          aria-label="Primary"
          className="flex w-full items-center justify-between gap-x-2 text-sm min-[360px]:text-base md:w-auto md:gap-x-8"
        >
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = activeId === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? 'true' : undefined}
                className={`inline-flex min-h-11 items-center border-y-[3px] border-transparent font-medium hover:border-b-white ${
                  isActive ? 'border-b-yellow! text-yellow' : ''
                }`}
              >
                {label}
              </a>
            );
          })}
          <a
            href={RESUME_URL}
            aria-label="Resume (PDF)"
            className="link inline-flex min-h-11 items-center font-bold"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};
