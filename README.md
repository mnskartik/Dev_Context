# DevContext

Your project's knowledge, connected and ready when you need it.

DevContext is an Atlassian Forge app that adds an issue panel to Jira. The panel brings together the issue, related work and (coming next) Confluence documentation, so developers know what matters before they change anything.

## Status: Phase 1, Forge foundation

- `jira:issuePanel` with a React + Vite Custom UI
- Resolver `getIssueContext` reads the open issue through the Jira REST API **as the current user**, so Jira permissions always apply
- The panel shows the issue summary, status, labels and components, a rule-based completeness check and the linked issues

## Setup

Requires an LTS version of Node (22 is recommended) and an Atlassian developer site with Jira (and Confluence for later phases).

```bash
npm install -g @forge/cli
forge login                 # uses an API token from id.atlassian.com
forge register              # writes this app's id into manifest.yml

npm install
npm run ui:install
npm run ui:build

forge deploy -e development
forge install -e development --product jira   # enter your site, e.g. you.atlassian.net
```

Open any Jira issue. The **DevContext** button appears on the issue's button bar and opens the panel.

### Development loop

```bash
forge tunnel     # hot-reloads backend code; rebuild the UI (npm run ui:build) for UI changes
```

When you change `manifest.yml` (scopes, modules), run `forge deploy` again, then `forge install --upgrade`.

## Layout

```
manifest.yml                 Forge modules, resources and scopes
src/
  index.js                   function handler entry
  resolvers/                 bridge endpoints (invoke targets)
  integrations/              Jira / Confluence REST clients
  services/                  business logic (issue normalization, scoring)
  utils/                     ADF -> text, response contract
static/devcontext-ui/        Custom UI (React + Vite) -> build/
```

Every resolver returns `{ success: true, data }` or `{ success: false, error: { code, message } }`.
