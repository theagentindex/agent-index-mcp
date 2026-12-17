/**
 * Buyer-word MCP tool contract for Agent Index.
 *
 * tools/list returns only the names in TOOL_RENAMES. Previous names are call
 * aliases: tools/call with an old name runs the same handler and the same
 * arguments object. Aliases are omitted from tools/list so a model selects
 * the buyer-word name.
 *
 * inputSchema and annotations are the live server's, keyed by the previous
 * name in input-schemas.json. Descriptions are the buyer-facing text.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const schemas = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'input-schemas.json'), 'utf8'),
);

const TOOL_TAGS = 'SOC 1, SOC 2, ISO 27001, ISO 27701, ISO 42001, PCI DSS, HITRUST, FedRAMP, CMMC, HIPAA, GDPR, DPDP, CERT-In, DORA, NIS2, ISMAP, GovRAMP and TX-RAMP';

const AUDIT_TAGS = 'CERT-In, CMMC, FedRAMP, GovRAMP, HIPAA, HITRUST, ISMAP, ISO 27001, ISO 27701, ISO 42001, PCI DSS, SOC 1 and SOC 2';

const ADVISOR_TAGS = 'CERT-In, CMMC, DPDP, FedRAMP, GDPR, GovRAMP, HIPAA, HITRUST, ISMAP, ISO 22301, ISO 27001, ISO 27701, ISO 42001, PCI DSS, SOC 1 and SOC 2';

export const TOOL_RENAMES = [
  {
    previousName: 'search_agents',
    name: 'find_compliance_tools',
    title: 'Find compliance tools',
    description: `Which AI tools can help us with SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC, DPDP or FedRAMP? Use this when a buyer asks for AI agents or tools for a compliance, GRC or security task, or by certification. This directory's tool listings are tagged for ${TOOL_TAGS} (agent-security products may also carry those tags). Returns the main GRC directory by default, with named agent-security products in a separate group. Pass segment=agent-security for that catalog only, or segment=all for both. Canonical theagentindex.io URLs. Not a ranking.`,
  },
  {
    previousName: 'get_agent',
    name: 'read_compliance_tool',
    title: 'Read a compliance tool',
    description: `What does this tool cover for SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC or FedRAMP? Use this when a buyer names a specific agent or product and wants its listing details. Returns that one listing, with the canonical page URL, summary, the certifications it is tagged for (directory tags: ${TOOL_TAGS}, plus any other tag stored on that listing), tasks and source citations.`,
  },
  {
    previousName: 'search_auditors',
    name: 'find_audit_firms',
    title: 'Find audit firms',
    description: `Which firms can audit us for SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC or FedRAMP? Use this when a buyer asks which firms can audit or certify them, by certification, country or US state, or whether a firm is accredited. Certifications on audit-firm listings: CERT-In, CMMC (including C3PAO accreditation), FedRAMP, GovRAMP, HIPAA, HITRUST, ISMAP, ISO 27001, ISO 27701, ISO 42001, PCI DSS, SOC 1 and SOC 2. The country filter matches a firm's offices; most listed firms have offices in India or the United States. Returns Verified and registry-listed firms, labelled by listing tier. Not a ranking or endorsement.`,
  },
  {
    previousName: 'get_auditor',
    name: 'read_audit_firm',
    title: 'Read an audit firm',
    description: `What certifications and offices are on this audit firm's listing? Use this when a buyer names a specific audit firm and wants its listing details. Returns that firm, including listing tier, the Verified flag, offices, the certifications it is tagged for (${AUDIT_TAGS}), and accreditation registry URLs.`,
  },
  {
    previousName: 'compare_agents',
    name: 'compare_compliance_tools',
    title: 'Compare compliance tools',
    description: `How do these tools compare on SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC or FedRAMP? Use this when a buyer names two to four agents or products and wants them compared. Returns those listings side by side and a canonical compare URL, including certification tags from the tool directory (${TOOL_TAGS}). Facts only. Not a ranking or recommendation.`,
  },
  {
    previousName: 'get_alternatives',
    name: 'find_tool_alternatives',
    title: 'Find tool alternatives',
    description: `What are the listed alternatives to Vanta or Drata for SOC 2, ISO 27001 or HIPAA? Use this when a buyer asks for alternatives to a named vendor. Returns the curated alternatives list for that listed agent, in the same order as /alternatives/{slug}/. Those listings carry the tool directory's certification tags (${TOOL_TAGS}). Facts only. Not a ranking or recommendation.`,
  },
  {
    previousName: 'search_advisors',
    name: 'find_advisory_firms',
    title: 'Find advisory firms',
    description: `Which consultants can help us prepare for ISO 27001, ISO 42001, DPDP, HIPAA, PCI DSS, CMMC or FedRAMP in India or the US? Use this when a buyer asks for readiness, implementation or vCISO advisory firms. Certifications on advisory listings: ${ADVISOR_TAGS}. The country filter matches a firm's offices (a firm with offices in India and the US appears under both); most listed firms have offices in India or the United States. Returns advisory listings with stated match reasons. Equal matches rotate daily. Not a ranking. Dual-role firms that also audit carry an also_audits label and independence note (a firm cannot certify a client it advised).`,
  },
  {
    previousName: 'plan_certification',
    name: 'certification_roadmap',
    title: 'Certification roadmap',
    description: 'How do we get SOC 2 certified, and what are the steps? Use this when a buyer asks how to get certified or authorized. Playbooks with official-source steps exist for FedRAMP, GovRAMP, SOC 2, ISO 27001, HIPAA, PCI DSS, CMMC and ISO 42001. Other certifications we list (for example DPDP) return the official program link and matching firms and tools, without invented steps. Returns those steps (all or one step), plus matching advisors, assessors and tools with stated reasons and no ranking. Never suggests the same firm as both advisor and assessor. Guidance only. Not legal advice.',
  },
  {
    previousName: 'request_shortlist',
    name: 'request_sourced_plan',
    title: 'Request a sourced plan',
    description: 'Can we get a free sourced plan for SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC, DPDP or FedRAMP, with firms and tools for each step? Use this when a buyer wants a free, sourced step-by-step plan, with firms and tools for each step, within 48 hours (audit firms, consultants, and/or AI tools). Accepted certification slugs are soc-1 (SOC 1), soc-2 or soc2 (SOC 2), iso-27001 or iso27001 (ISO 27001), iso-27701 (ISO 27701), iso-42001 (ISO 42001), hitrust (HITRUST), pci-dss (PCI DSS), fedramp (FedRAMP), cmmc (CMMC), hipaa (HIPAA), cert-in (CERT-In), ismap (ISMAP), govramp (GovRAMP), dpdp (DPDP), tx-ramp (TX-RAMP) and dora (DORA). Full country names such as United States are fine. Stores the request for review (source=mcp). Consent must be true. Replies with that plan promise. No buyer data goes to any firm.',
  },
];

export const MCP_TOOL_ALIASES = Object.fromEntries(
  TOOL_RENAMES.map((tool) => [tool.previousName, tool.name]),
);

const CANONICAL_NAMES = new Set(TOOL_RENAMES.map((tool) => tool.name));

function listedTool(def) {
  const prior = schemas[def.previousName];
  if (!prior) throw new Error(`Missing input schema for ${def.previousName}`);
  return {
    name: def.name,
    title: def.title,
    description: def.description,
    annotations: prior.annotations,
    inputSchema: prior.inputSchema,
  };
}

/** tools/list payload. Previous names are not included. */
export function listTools() {
  return TOOL_RENAMES.map(listedTool);
}

/** Canonical buyer-word name, or null when the name is neither current nor an alias. */
export function resolveToolName(name) {
  if (CANONICAL_NAMES.has(name)) return name;
  return MCP_TOOL_ALIASES[name] || null;
}

/**
 * Call the handler for the canonical name. An alias receives the same
 * arguments object the caller passed. Unknown names do not call a handler.
 */
export function callTool(name, args, handlers) {
  const canonical = resolveToolName(name);
  const handler = canonical ? handlers?.[canonical] : undefined;
  if (typeof handler !== 'function') {
    return { isError: true, error: `Unknown tool: ${name}` };
  }
  return handler(args);
}
