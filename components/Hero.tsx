import React from 'react';
import { CONTACTS, USER_INFO } from '../data';
import { Band } from './Section';
import { externalLink } from './externalLink';

const heroContacts = ['GitHub', 'Email'].flatMap((name) =>
  CONTACTS.filter(({ platform }) => platform === name)
);

/** Introduction beside two close-ups of real product screens. */
export const Hero: React.FC = () => (
  <section aria-labelledby="intro-name">
    <Band
      tone="bg-blue text-white"
      className="grid items-center gap-10 pt-8 pb-14 md:grid-cols-2 lg:gap-16 lg:pt-16 lg:pb-24"
    >
      <div>
        <h1 id="intro-name" className="display text-[clamp(2.875rem,7.5vw,6.75rem)] leading-[0.98]">
          {USER_INFO.name.split(' ').map((part) => (
            <span key={part} className="block">
              {part}{' '}
            </span>
          ))}
        </h1>
        <p className="mt-5 text-[clamp(1.375rem,2.2vw,1.875rem)] leading-tight font-bold">
          {USER_INFO.title}
        </p>
        <p className="mt-4 max-w-[34em] text-lg">{USER_INFO.summary}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="#work"
            className="inline-flex min-h-12 items-center bg-yellow px-6 font-bold text-ink transition-colors hover:bg-white"
          >
            View work
          </a>
          {heroContacts.map(({ platform, link }) => (
            <a key={platform} href={link} {...externalLink(link)} className="link inline-flex min-h-12 items-center font-semibold">
              {platform}
            </a>
          ))}
        </div>
        <p className="mt-4 text-base">
          {USER_INFO.location}. {USER_INFO.status}.
        </p>
      </div>

      {/* The right-hand image overlaps the first; padding reserves the overhang. */}
      <div className="relative pb-[22%]">
        <img
          src="/work/baystate-review-batch.png"
          alt="Bay State Catalog Studio batch list with made-up products, each showing what it still needs before approval."
          width={1380}
          height={1014}
          className="w-[86%] shadow-[0_18px_0_rgb(8_14_90/0.35)]"
        />
        <img
          src="/work/laplo-suggested-edit.png"
          alt="Laplo suggested edit showing the old and new wording with Reject and Accept buttons."
          width={618}
          height={642}
          className="absolute right-0 bottom-0 w-[62%] shadow-[0_14px_0_rgb(8_14_90/0.45)]"
        />
      </div>
    </Band>
  </section>
);
