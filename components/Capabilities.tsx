import React from 'react';
import { CAPABILITY_GROUPS } from '../data';
import { Section } from './Section';

export const Capabilities: React.FC = () => (
  <Section id="skills" heading="Skills" tone="bg-yellow text-ink" className="py-14 lg:py-22">
    <div className="mt-8 grid gap-9 md:grid-cols-3 lg:gap-16">
      {CAPABILITY_GROUPS.map((group) => (
        <div key={group.id}>
          <h3 className="text-lg font-bold">{group.label}</h3>
          <ul className="mt-3 text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.4] font-semibold">
            {group.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);
