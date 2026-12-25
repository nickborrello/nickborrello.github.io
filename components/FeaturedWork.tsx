import React from 'react';
import { PROJECTS } from '../data';
import { ProjectItem } from '../types';
import { Band } from './Section';
import { externalLink } from './externalLink';
import { ShopSiteMcpDiagram } from './diagrams/ShopSiteMcpDiagram';

const FEATURED = PROJECTS.filter((p) => p.featured);
const ALSO_BUILT = PROJECTS.filter((p) => !p.featured);

/** Each project owns a colour field, taken from its product where it has one. */
const TONES: Record<string, { band: string; rule: string }> = {
  'p-baystate': { band: 'bg-green text-white', rule: 'border-yellow' },
  'p-laplo': { band: 'bg-orange text-umber', rule: 'border-umber' },
  'p-shopsite': { band: 'bg-sky text-ink', rule: 'border-blue' },
};
const DEFAULT_TONE = { band: 'bg-white text-ink', rule: 'border-ink' };

const CaseVisual: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.id === 'p-shopsite') return <ShopSiteMcpDiagram />;
  if (!project.image) return null;
  return (
    <img
      src={project.image}
      alt={project.imageAlt ?? `${project.title} screenshot`}
      width={1280}
      height={800}
      loading="lazy"
      decoding="async"
      className="w-full shadow-[0_14px_0_rgb(0_0_0/0.22)]"
    />
  );
};

const ProjectCaseStudy: React.FC<{ project: ProjectItem; flip: boolean }> = ({ project, flip }) => {
  const tone = TONES[project.id] ?? DEFAULT_TONE;
  const projectLink = project.link ?? project.repoUrl;

  return (
    <article aria-labelledby={`${project.id}-title`}>
      <Band tone={tone.band}>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
            <CaseVisual project={project} />
          </div>
          <div className="lg:col-span-5">
            <h2 id={`${project.id}-title`} className="display text-[clamp(2rem,3.7vw,3.125rem)] leading-[1.02]">
              {project.title}
            </h2>
            <p className="mt-4 text-lg">{project.summary}</p>
          </div>
        </div>

        {project.highlights && (
          <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-14">
            {project.highlights.map((item) => (
              <li key={item} className={`border-t-[3px] pt-3.5 text-base ${tone.rule}`}>
                {item}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-7 text-base font-semibold">{project.tech.join(', ')}</p>

        {projectLink && (
          <a
            href={projectLink}
            {...externalLink(projectLink)}
            className="mt-6 inline-flex min-h-12 items-center bg-umber px-6 font-bold text-white transition-colors hover:bg-white hover:text-umber"
          >
            {project.link ? `Open ${new URL(project.link).hostname}` : 'View the code'}
          </a>
        )}
      </Band>
    </article>
  );
};

export const FeaturedWork: React.FC = () => (
  <section id="work" aria-label="Featured work" className="scroll-mt-header">
    {FEATURED.map((project, i) => (
      <ProjectCaseStudy key={project.id} project={project} flip={i % 2 === 1} />
    ))}

    {ALSO_BUILT.length > 0 && (
      <Band className="pt-14 lg:pt-22">
        <h2 className="display text-[clamp(2.25rem,5vw,4rem)]">Also built</h2>
        <ul className="mt-7 grid gap-8 md:grid-cols-2 lg:gap-16">
          {ALSO_BUILT.map((project) => (
            <li key={project.id}>
              <h3 className="text-2xl leading-tight font-bold">
                {project.repoUrl ? (
                  <a href={project.repoUrl} {...externalLink(project.repoUrl)} className="link text-blue">
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mt-2">{project.summary}</p>
              <p className="mt-2 text-base font-semibold">{project.tech.join(', ')}</p>
            </li>
          ))}
        </ul>
      </Band>
    )}
  </section>
);
