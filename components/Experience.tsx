import React from 'react';
import { WORK_EXPERIENCE, EDUCATION } from '../data';
import { Section } from './Section';

const ROW = 'grid gap-x-16 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]';

export const Experience: React.FC = () => (
  <Section id="experience" heading="Experience">
    <ol>
      {WORK_EXPERIENCE.map((item) => (
        <li key={item.id} className={`${ROW} mt-9 border-t-4 border-ink pt-6`}>
          <div>
            <h3 className="text-[1.625rem] leading-tight font-bold">{item.company}</h3>
            <p className="mt-2 font-semibold text-blue">{item.role}</p>
            <p className="mt-1 text-base">
              {item.period}
              <br />
              {item.location}
            </p>
          </div>
          <div>
            <p className="text-lg font-semibold">{item.summary}</p>
            <ul className="mt-3.5 list-disc space-y-3 pl-5">
              {item.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="mt-4 text-base font-semibold">{item.skills.join(', ')}</p>
          </div>
        </li>
      ))}
    </ol>

    <h2 className="sr-only">Education</h2>
    <ol>
      {EDUCATION.map((edu) => (
        <li key={edu.id} className={`${ROW} mt-7 border-t border-ink/30 pt-5`}>
          <h3 className="text-[1.3125rem] leading-tight font-bold">{edu.degree}</h3>
          <div>
            <p className="font-semibold">
              {edu.school}, {edu.period}
            </p>
            {edu.highlights.map((h) => (
              <p key={h} className="mt-1">
                {h}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  </Section>
);
