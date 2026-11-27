import React from 'react';
import { ArrowDown, Github, Mail, MapPin } from 'lucide-react';
import { CONTACTS, USER_INFO } from '../data';
import { SystemsDrawing } from './diagrams/SystemsDrawing';

const heroContacts = CONTACTS.filter(({ platform }) => platform === 'GitHub' || platform === 'Email').reverse();

/** Portfolio introduction paired with a traceable example of Nick's engineering work. */
export const Hero: React.FC = () => (
  <section aria-labelledby="intro-name" className="relative bg-nier-beige/75">
    <div className="mx-auto grid max-w-5xl items-center gap-7 px-5 py-8 sm:px-8 sm:py-12 md:grid-cols-2 lg:gap-12 lg:py-14">
      <div className="min-w-0">
        <h1 id="intro-name" className="font-tech font-bold text-[clamp(2.5rem,10.3vw,6rem)] leading-[0.92] tracking-[-0.035em] md:text-[clamp(4rem,9vw,6rem)]">
          {USER_INFO.name}
        </h1>
        <p className="mt-3 font-tech text-xl leading-tight font-semibold text-accent sm:text-2xl lg:mt-5">
          {USER_INFO.title}
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-nier-dark sm:mt-5 sm:text-base">
          {USER_INFO.summary}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 min-[360px]:gap-x-5 sm:mt-7">
          <a href="#work" className="group inline-flex min-h-11 items-center gap-3 bg-nier-darker px-4 font-tech font-bold text-nier-beige transition-colors hover:bg-nier-panel">
            View work
            <ArrowDown size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
          </a>
          {heroContacts.map(({ platform, link }) => {
            const isGitHub = platform === 'GitHub';
            const Icon = isGitHub ? Github : Mail;
            return (
              <a key={platform} href={link} target={isGitHub ? '_blank' : undefined} rel={isGitHub ? 'noopener noreferrer' : undefined}
                className="inline-flex min-h-11 items-center gap-1.5 font-tech font-bold underline-offset-4 hover:text-accent hover:underline">
                <Icon size={15} aria-hidden="true" /> {platform}
              </a>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs leading-relaxed text-nier-dark sm:mt-6">
          <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{USER_INFO.location}</span>
          <span aria-hidden="true">/</span>
          <span>{USER_INFO.status}</span>
        </div>
      </div>
      <SystemsDrawing />
    </div>
  </section>
);
