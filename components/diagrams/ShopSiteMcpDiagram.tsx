import React from 'react';

/** Vertical connector with its transport label beside the line. */
const Connector: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-3.5 pl-5 sm:pl-7">
    <span className="h-13 w-1 shrink-0 bg-blue" aria-hidden="true" />
    <p className="text-[15px] leading-tight font-semibold">{label}</p>
  </div>
);

const Node: React.FC<{ title: string; tone?: string; children: React.ReactNode }> = ({
  title,
  tone = 'bg-white',
  children,
}) => (
  <div className={`p-5 sm:p-7 ${tone}`}>
    <p className="text-xl leading-tight font-bold sm:text-2xl">{title}</p>
    <p className="mt-1.5 text-[15px] leading-normal">{children}</p>
  </div>
);

/**
 * ShopSite MCP architecture: an LLM client reaches legacy ShopSite XML/CGI
 * endpoints through typed, validated tools.
 *
 * Built from HTML text rather than a scaled SVG so labels wrap and keep their
 * size on narrow screens.
 */
export const ShopSiteMcpDiagram: React.FC = () => (
  <figure aria-label="ShopSite MCP Server architecture">
    <Node title="LLM client">Any MCP host: Claude, IDEs, autonomous agent runtimes</Node>
    <Connector label="Model Context Protocol over stdio" />
    <Node title="ShopSite MCP server" tone="bg-blue text-white">
      Typed Zod tools for products, orders, and inventory. Schema validation on all parameters,
      with no raw API access.
    </Node>
    <Connector label="HMAC-SHA1 authenticated XML / CGI" />
    <Node title="ShopSite back office">
      Legacy XML / CGI endpoints for order processing and catalog management
    </Node>
  </figure>
);
