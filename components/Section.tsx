import React from 'react';

interface BandProps {
  /** Full-width background and text colour, e.g. "bg-blue text-white". */
  tone?: string;
  className?: string;
  children: React.ReactNode;
}

/** Full-width colour field with the shared gutters and content rail. */
export const Band: React.FC<BandProps> = ({ tone = '', className = 'py-14 lg:py-24', children }) => (
  <div className={`${tone} px-5 sm:px-10 lg:px-16`}>
    <div className={`mx-auto max-w-[77.5rem] ${className}`}>{children}</div>
  </div>
);

interface SectionProps extends BandProps {
  id: string;
  heading: string;
}

/** Anchored page section: a band with its own heading. */
export const Section: React.FC<SectionProps> = ({ id, heading, children, ...band }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-header">
    <Band {...band}>
      <h2 id={`${id}-heading`} className="display text-[clamp(2.25rem,5vw,4rem)]">
        {heading}
      </h2>
      {children}
    </Band>
  </section>
);
