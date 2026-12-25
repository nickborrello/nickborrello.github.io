import React from 'react';
import { CONTACTS, USER_INFO } from '../data';
import { Section } from './Section';
import { externalLink } from './externalLink';

/** Closing band: short bio, contact links, and the copyright line. */
export const About: React.FC = () => (
  <Section
    id="about"
    heading="About & contact"
    tone="bg-blue text-white"
    className="pt-14 pb-10 lg:pt-24 lg:pb-14"
  >
    <div className="mt-7 grid items-start gap-8 md:grid-cols-2 lg:gap-16">
      <p className="text-[clamp(1.1875rem,1.8vw,1.4375rem)]">{USER_INFO.bio}</p>
      <ul className="text-[clamp(1.125rem,1.9vw,1.5rem)] font-bold">
        {CONTACTS.map(({ platform, handle, link }) => (
          <li key={platform}>
            <a
              href={link}
              {...externalLink(link)}
              aria-label={`${platform}: ${handle}`}
              className="link inline-flex min-h-12 items-center [overflow-wrap:anywhere]"
            >
              {handle}
            </a>
          </li>
        ))}
      </ul>
    </div>
    <p className="mt-14 text-[15px]">
      © {new Date().getFullYear()} {USER_INFO.name}
    </p>
  </Section>
);
