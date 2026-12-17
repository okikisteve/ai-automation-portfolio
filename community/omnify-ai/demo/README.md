# Omnify AI demonstration lab

Independent, client-neutral proof of concept using fictional data. No model, customer records, billing, external actions or live deployments are included.

- [Static website source](index.html): self-contained browser lab. Download the HTML and open it locally, or deploy it to an approved static host.
- [Decision engine](demo-engine.mjs): deterministic validation, routing and reporting.
- [Manual n8n workflow](n8n-manual-demo.json): import and manually execute; three synthetic results, no credentials required.
- [Authenticated n8n webhook template](n8n-authenticated-demo.json): inactive POST endpoint. Assign your own Header Auth credential in n8n, use its test URL first, and keep the key off public pages. Never expose a credential in client-side JavaScript.
- [Example inputs](sample-inputs.json): fictional test fixtures.

## Setup

1. In your own n8n workspace import the manual JSON using Import from File.
2. Open the workflow and execute manually. Expect lead priority High, support priority High, and reporting estimated hours saved 2.5; each result is for human review only.
3. For the optional webhook, import the second JSON; configure Header Auth in n8n before testing. Send one example object as JSON with the authentication header from a trusted server or local test client, not the public browser. Leave the workflow inactive until access controls and execution retention are reviewed.
4. For real AI-assisted drafting, add a model node **after validation** only for permitted, sanitized inputs. Keep the model's output advisory, validate against an explicit output schema and retain human approval. Configure credentials in n8n, set usage limits, and obtain approval before any paid API use. The model step is a planned extension, not included or tested.
5. The static page does not call the webhook. A server-side authenticated proxy, rate limits, consent and privacy review are prerequisites for a public connected version.

## Evidence and limits

Eight direct decision-engine checks passed before publication (priority, consent, security routing, report arithmetic, invalid counts, unknown routes and no external action). n8n import/execution, external hosting and live AI are not verified. Execution-retention settings are proposed and must be confirmed in the target n8n environment. Do not submit real customer data.
