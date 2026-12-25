import React from 'react';

/** Vertical connector with its transport label beside the arrow. */
const Connector: React.FC<{ label: string }> = ({ label }) => (
  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 py-1">
    <svg viewBox="0 0 10 36" width="10" height="36" className="col-start-2" aria-hidden="true" focusable="false">
      <path d="M5 0v29" stroke="currentColor" strokeWidth="1.4" />
      <path d="m1 27 4 8 4-8z" fill="currentColor" />
    </svg>
    <p className="font-tech text-[13px] leading-tight font-semibold sm:text-sm">{label}</p>
  </div>
);

const nodeClass = 'border border-nier-dark/30 bg-nier-beige-dim/45 px-3 py-3 sm:px-4';
const titleClass = 'font-tech text-base leading-tight font-bold tracking-[0.04em] text-nier-darker sm:text-lg';
const detailClass = 'mt-1 text-balance text-[13px] leading-snug';

/**
 * ShopSite-MCP — architecture diagram.
 * An LLM client connects over the Model Context Protocol to the ShopSite-MCP server, which
 * exposes typed Zod tools wrapping legacy ShopSite XML/CGI endpoints with HMAC-SHA1 authentication.
 *
 * Built from HTML text rather than a scaled SVG so labels wrap and keep their size on narrow screens.
 */
export const ShopSiteMcpDiagram: React.FC = () => (
  <figure aria-label="ShopSite MCP Server architecture" className="p-3 text-nier-dark sm:p-5">
    <div className={`${nodeClass} text-center`}>
      <p className={titleClass}>LLM client</p>
      <p className={detailClass}>Any MCP host: Claude, IDEs, autonomous agent runtimes</p>
    </div>

    <Connector label="Model Context Protocol over stdio" />

    <div className={`${nodeClass} border-l-[3px] border-l-accent`}>
      <p className={titleClass}>ShopSite MCP server</p>
      <p className={detailClass}>Typed Zod tools for products, orders, and inventory</p>
      <p className={detailClass}>Schema validation on all parameters</p>
      <p className="mt-1.5 font-tech text-sm leading-tight font-semibold text-accent">
        Typed action boundaries, no raw API access
      </p>
    </div>

    <Connector label="HMAC-SHA1 authenticated XML / CGI" />

    <div className={`${nodeClass} text-center`}>
      <p className={titleClass}>ShopSite back office</p>
      <p className={detailClass}>Legacy XML / CGI endpoints for order processing and catalog management</p>
    </div>
  </figure>
);
