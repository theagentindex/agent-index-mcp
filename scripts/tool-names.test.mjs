import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  MCP_TOOL_ALIASES,
  TOOL_RENAMES,
  callTool,
  listTools,
  resolveToolName,
} from '../tools/catalog.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const schemas = JSON.parse(readFileSync(join(root, 'tools/input-schemas.json'), 'utf8'));

const REQUIRED_MAP = {
  plan_certification: 'certification_roadmap',
  search_auditors: 'find_audit_firms',
  search_advisors: 'find_advisory_firms',
  search_agents: 'find_compliance_tools',
};

test('every previous name maps to one buyer-word name', () => {
  assert.equal(TOOL_RENAMES.length, 9);
  assert.equal(Object.keys(MCP_TOOL_ALIASES).length, 9);
  for (const tool of TOOL_RENAMES) {
    assert.equal(MCP_TOOL_ALIASES[tool.previousName], tool.name);
    assert.match(tool.name, /^[a-z0-9_]+$/);
  }
  for (const [previousName, name] of Object.entries(REQUIRED_MAP)) {
    assert.equal(MCP_TOOL_ALIASES[previousName], name);
  }
});

test('tools/list shows only the new names', () => {
  const listed = listTools();
  const names = listed.map((tool) => tool.name);
  assert.deepEqual(names, TOOL_RENAMES.map((tool) => tool.name));
  for (const previousName of Object.keys(MCP_TOOL_ALIASES)) {
    assert.equal(names.includes(previousName), false);
  }
});

test('each description opens with a buyer question and keeps the live parameter schema', () => {
  const listed = listTools();
  for (const tool of listed) {
    const question = tool.description.split(/(?<=\?)\s/)[0];
    assert.equal(tool.description.startsWith(question), true);
    assert.equal(question.endsWith('?'), true);
    const def = TOOL_RENAMES.find((row) => row.name === tool.name);
    const prior = schemas[def.previousName];
    assert.deepEqual(tool.inputSchema, prior.inputSchema);
    assert.deepEqual(tool.annotations, prior.annotations);
  }
  const roadmap = listed.find((tool) => tool.name === 'certification_roadmap');
  assert.equal(
    roadmap.description.startsWith('How do we get SOC 2 certified, and what are the steps?'),
    true,
  );
});

test('framework claims stay inside what each tool can answer', () => {
  const byName = Object.fromEntries(listTools().map((tool) => [tool.name, tool.description]));
  for (const name of ['find_audit_firms', 'read_audit_firm']) {
    for (const absent of ['DPDP', 'DORA', 'GDPR', 'TX-RAMP', 'NIS2', 'ISO 22301']) {
      assert.equal(byName[name].includes(absent), false, `${name} claims ${absent}`);
    }
    assert.match(byName[name], /ISO 42001/);
    assert.match(byName[name], /PCI DSS/);
    assert.match(byName[name], /SOC 2/);
  }
  assert.match(byName.find_advisory_firms, /ISO 22301/);
  assert.match(byName.find_advisory_firms, /DPDP/);
  assert.match(byName.find_advisory_firms, /GDPR/);
  assert.equal(byName.find_advisory_firms.includes('DORA'), false);
  assert.equal(byName.find_compliance_tools.includes('ISO 22301'), false);
  assert.match(byName.find_compliance_tools, /ISO 42001/);
  assert.match(byName.find_compliance_tools, /PCI DSS/);
  assert.match(byName.find_compliance_tools, /DPDP/);
  assert.match(byName.certification_roadmap, /FedRAMP, GovRAMP, SOC 2, ISO 27001, HIPAA, PCI DSS, CMMC and ISO 42001/);
  assert.match(byName.request_sourced_plan, /dpdp/);
  assert.match(byName.request_sourced_plan, /tx-ramp/);
  assert.match(byName.request_sourced_plan, /dora/);
  assert.match(byName.request_sourced_plan, /iso-42001/);
});

test('every new name and every old alias call the same handler with the same arguments', () => {
  const calls = [];
  const handlers = Object.fromEntries(
    TOOL_RENAMES.map((tool) => [tool.name, (args) => {
      calls.push({ name: tool.name, args });
      return { ok: true, name: tool.name };
    }]),
  );

  for (const tool of TOOL_RENAMES) {
    const args = { framework: 'soc-2', slug: 'vanta', from: tool.previousName };
    const viaNew = callTool(tool.name, args, handlers);
    const viaOld = callTool(tool.previousName, args, handlers);
    assert.deepEqual(viaNew, { ok: true, name: tool.name });
    assert.deepEqual(viaOld, { ok: true, name: tool.name });
    assert.equal(resolveToolName(tool.name), tool.name);
    assert.equal(resolveToolName(tool.previousName), tool.name);
  }

  assert.equal(calls.length, 18);
  for (let i = 0; i < calls.length; i += 2) {
    assert.equal(calls[i].name, calls[i + 1].name);
    assert.equal(calls[i].args, calls[i + 1].args);
  }
});

test('an unknown name does not call a handler', () => {
  let called = false;
  const handlers = { find_compliance_tools: () => { called = true; return { ok: true }; } };
  const result = callTool('search_widgets', { query: 'soc 2' }, handlers);
  assert.equal(called, false);
  assert.equal(result.isError, true);
  assert.equal(resolveToolName('search_widgets'), null);
});

test('README lists every old to new mapping', () => {
  const readme = readFileSync(join(root, 'README.md'), 'utf8');
  for (const tool of TOOL_RENAMES) {
    assert.match(readme, new RegExp(`\\| \`${tool.previousName}\` \\| \`${tool.name}\` \\|`));
  }
  assert.match(readme, /not listed/);
});
