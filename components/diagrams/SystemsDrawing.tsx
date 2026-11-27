import React, { useId } from 'react';

const layers = [
  { name: 'Applications', examples: 'Product interfaces · developer tools' },
  { name: 'Applied AI', examples: 'Agents · document intelligence' },
  { name: 'Data & infrastructure', examples: 'Data pipelines · deployment' },
] as const;

/** Portfolio-wide axonometric drawing. All three labels stay readable without the artwork or interaction. */
export const SystemsDrawing: React.FC = () => {
  const id = useId();
  const ink = 'var(--color-nier-darker)';
  const paper = 'var(--color-nier-beige)';
  const dim = 'var(--color-nier-beige-dim)';
  const grid = 'var(--color-nier-grid)';
  const red = 'var(--color-accent)';

  return (
    <figure aria-labelledby={id} className="mx-auto w-full max-w-md border-y border-nier-dark/35 md:mr-0">
      <figcaption id={id} className="border-b border-nier-dark/20 pt-3 pb-2 font-tech text-xl leading-tight font-semibold sm:text-2xl">
        How I build AI systems
      </figcaption>
      <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-2 py-2 sm:gap-3">
        <svg viewBox="0 0 252 300" width="252" height="300" className="block h-auto w-full" aria-hidden="true" focusable="false">
          <defs>
            <pattern id={`${id}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M-1 1 1-1M0 5 5 0m-1 6 2-2" fill="none" stroke={ink} strokeWidth=".8" />
            </pattern>
          </defs>

          {/* Shared registration marks make this one stack, not three separate illustrations. */}
          <g fill="none" stroke={ink} strokeWidth=".8" opacity=".42">
            <path d="M15 70v187m65-144v185M160 21v186m65-143v188" strokeDasharray="2 5" />
            <path d="m7 263 152-52 75 46-154 43z" strokeDasharray="2 4" />
            <path d="M5 67h15m-7-7v15M151 11h15m-7-7v15M218 244h14m-7-7v15" />
          </g>

          {/* Foundation: stored records, a pipeline, and a deployment target. */}
          <g transform="matrix(1 -.34 .72 .47 15 254)" stroke={ink} strokeLinejoin="round">
            <path d="M0 0h145v90H0z" transform="translate(0 10)" fill={ink} />
            <path d="M0 0h145v90H0z" fill={dim} strokeWidth="1.6" />
            <path d="M8 8h129v74H8z" fill="none" stroke={grid} />
            <path d="M42 44h15m29 0h13m-49 0v21h40V44" fill="none" strokeWidth="1.6" />
            <path d="M14 34v24c0 5 25 5 25 0V34" fill={paper} strokeWidth="1.5" />
            <path d="M14 42c0 5 25 5 25 0m-25 8c0 5 25 5 25 0" fill="none" />
            <ellipse cx="26.5" cy="34" rx="12.5" ry="5" fill={paper} strokeWidth="1.5" />
            <path d="M57 35h29v18H57z" fill={paper} strokeWidth="1.5" />
            <path d="M62 44h19m-4-4 4 4-4 4" fill="none" strokeWidth="1.5" />
            <path d="M100 27h31v17h-31zm0 20h31v17h-31z" fill={ink} />
            <path d="M105 36h11m-11 20h11" fill="none" stroke={paper} strokeWidth="2" />
            <path d="M124 36h2m-2 20h2" fill="none" stroke={dim} strokeWidth="2" />
          </g>

          {/* Logic: branched model calls converge into a checked result. */}
          <g transform="matrix(1 -.34 .72 .47 15 161)" stroke={ink} strokeLinejoin="round">
            <path d="M0 0h145v90H0z" transform="translate(0 10)" fill={`url(#${id}-hatch)`} />
            <path d="M0 0h145v90H0z" fill={paper} strokeWidth="1.6" />
            <path d="M7 7h131v76H7z" fill="none" stroke={grid} />
            <path d="M34 44h13V26h12m-12 18v18h12m27-36h13v18h12m-25 18h13V44" fill="none" stroke={red} strokeWidth="2" />
            <path d="M14 34h20v20H14z" fill={dim} strokeWidth="1.4" />
            <path d="M19 41h10m-10 6h7" fill="none" strokeWidth="1.4" />
            <path d="M59 15h27v22H59zm0 36h27v22H59z" fill={ink} strokeWidth="1.4" />
            <path d="M64 22h17m-17 8h10m-10 28h17m-17 8h10" fill="none" stroke={paper} strokeWidth="1.6" />
            <path d="M111 33h22v22h-22z" fill={red} stroke={red} strokeWidth="1.4" />
            <path d="m116 44 4 4 8-8" fill="none" stroke={paper} strokeWidth="2" />
          </g>

          {/* Surface: a product interface and a command-line tool on the same plane. */}
          <g transform="matrix(1 -.34 .72 .47 15 68)" stroke={ink} strokeLinejoin="round">
            <path d="M0 0h145v90H0z" transform="translate(0 10)" fill={dim} />
            <path d="M0 0h145v90H0z" fill={paper} strokeWidth="1.6" />
            <path d="M9 10h77v69H9z" fill={paper} strokeWidth="1.5" />
            <path d="M9 10h77v11H9z" fill={ink} />
            <path d="M14 15h3m3 0h3m3 0h3" stroke={paper} strokeWidth="2" />
            <path d="M15 29h16v43H15zm22 0h42v20H37z" fill={dim} />
            <path d="M42 35h30m-30 6h20m-5 15v16m-19-15h13m-13 7h10m14-7h16m-16 7h12M19 36h7m-7 8h7m-7 8h7" fill="none" strokeWidth="1.4" />
            <path d="M94 24h43v44H94z" fill={ink} strokeWidth="1.5" />
            <path d="M94 32h43m-36 10 4 4-4 4m8 0h9m-17 9h26" fill="none" stroke={paper} strokeWidth="1.5" />
          </g>

          {/* Leader guides point to the adjacent HTML labels. */}
          <g className="hidden min-[360px]:inline" strokeWidth="1" fill={paper}>
            <path d="M213 61h15l9-11h14m-38 199h38" stroke={ink} fill="none" />
            <circle cx="213" cy="61" r="2.5" stroke={ink} />
            <circle cx="213" cy="249" r="2.5" stroke={ink} />
            <path d="M213 155h15l5-5h18" stroke={red} fill="none" />
            <circle cx="213" cy="155" r="2.5" stroke={red} />
          </g>
        </svg>
        <ul role="list" className="grid auto-rows-fr self-stretch">
          {layers.map(({ name, examples }) => (
            <li key={name} className="flex min-w-0 flex-col justify-center py-1">
              <span className="font-tech text-base leading-none font-bold sm:text-lg">{name}</span>
              <span className="mt-1 text-xs leading-snug text-nier-dark">{examples}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
};
