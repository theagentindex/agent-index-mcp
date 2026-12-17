# Agent Index — GRC & Compliance

GRC & compliance directory for AI assistants: free, read-only search of compliance audit firms (SOC 2, ISO 27001, PCI DSS, HITRUST, FedRAMP, CMMC) and GRC/security AI agents, cross-checked against official registries. By Heritage Services, publisher of theagentindex.io. Not affiliated with other projects named Agent Index.

The server is read-only. It covers an open [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) dataset of governance, risk, compliance, and security AI agents, plus compliance audit firms. DOI: [10.5281/zenodo.23604511](https://doi.org/10.5281/zenodo.23604511).

## Endpoint

- URL: `https://theagentindex.io/api/mcp`
- Transport: Streamable HTTP
- Authentication: none
- Protocol version: `2025-03-26`
- Package version: `1.3.0` (this repository). Not published to a registry by this change.
- Official MCP Registry record still published: `io.theagentindex/agent-index` 1.2.1
- Live `initialize` serverInfo version: `1.4.0`

## Tools

`tools/list` shows the buyer-word names. The previous name still works on `tools/call`: it runs the same handler with the same arguments. Previous names are not listed, so a model selects the buyer-word name instead of a second copy of the same tool.

The hosted endpoint is served by the site. This repository defines the names, descriptions, and alias dispatch the server should expose. Until that server is updated, a live `tools/list` still returns the previous names.

The names, descriptions, and alias dispatch live in [`tools/catalog.mjs`](tools/catalog.mjs). Parameter schemas are the live server's schemas, unchanged, in [`tools/input-schemas.json`](tools/input-schemas.json).

| Previous name | Listed name |
| --- | --- |
| `search_agents` | `find_compliance_tools` |
| `get_agent` | `read_compliance_tool` |
| `search_auditors` | `find_audit_firms` |
| `get_auditor` | `read_audit_firm` |
| `compare_agents` | `compare_compliance_tools` |
| `get_alternatives` | `find_tool_alternatives` |
| `search_advisors` | `find_advisory_firms` |
| `plan_certification` | `certification_roadmap` |
| `request_shortlist` | `request_sourced_plan` |

Each listed description opens with the buyer question it answers.

- `find_compliance_tools`: Which AI tools can help us with SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC, DPDP or FedRAMP?
- `read_compliance_tool`: What does this tool cover for SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC or FedRAMP?
- `find_audit_firms`: Which firms can audit us for SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC or FedRAMP?
- `read_audit_firm`: What certifications and offices are on this audit firm's listing?
- `compare_compliance_tools`: How do these tools compare on SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC or FedRAMP?
- `find_tool_alternatives`: What are the listed alternatives to Vanta or Drata for SOC 2, ISO 27001 or HIPAA?
- `find_advisory_firms`: Which consultants can help us prepare for ISO 27001, ISO 42001, DPDP, HIPAA, PCI DSS, CMMC or FedRAMP in India or the US?
- `certification_roadmap`: How do we get SOC 2 certified, and what are the steps?
- `request_sourced_plan`: Can we get a free sourced plan for SOC 2, ISO 27001, ISO 42001, HIPAA, PCI DSS, CMMC, DPDP or FedRAMP, with firms and tools for each step?

## Client config

```json
{"$schema":"https://agent-plugins.org/schemas/1.0.0/mcp.schema.json","mcpServers":{"agent-index":{"type":"streamable-http","url":"https://theagentindex.io/api/mcp"}}}
```

The same object is in [`mcp.json`](mcp.json).

Send a User-Agent header with your requests. Some hosting layers block the default Python-urllib User-Agent; httpx, Node and the official MCP SDKs work as they are.

## Links

- Docs: https://theagentindex.io/data/#mcp
- Privacy: https://theagentindex.io/privacy/
- Contact: https://theagentindex.io/contact/
- Support: sales@heritageservices.online

## License

The code and config in this repository are released under the MIT License (see [LICENSE](LICENSE)). The Agent Index data served by the endpoint is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Publisher: Heritage Services.
