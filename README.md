# DevContext

DevContext adds a read-only issue panel to Jira using Forge Custom UI. It shows the current issue, status, priority, assignee, components, labels and linked issues. Use Refresh after editing an issue.

The resolver reads the issue identifier from Forge context and calls Jira as the current user with the read:jira-work scope. It uses the description to calculate a score and omits it from the response. The app has no database or external data service. Application warnings contain a fixed operation name and an error category.

Each of five checks contributes 20 points. They look for more than 40 characters of description, an acceptance criteria heading or ordered Given/When/Then words, labels, components and issue links. The score is a heuristic. Hidden fields can lower it.

## Local verification

Use Node 22, npm and an authenticated Forge CLI. The manifest already identifies the app. Keep that ID for releases. Register a separate app only for an independent fork.

```sh
npm ci
npm run ui:install
npm run check
npm run lint
npm audit --audit-level=moderate
npm --prefix static/devcontext-ui audit --audit-level=moderate
```

The check command runs Vitest and builds the UI under static/devcontext-ui/build. GitHub Actions runs these checks and dependency audits on pushes and pull requests. Forge lint requires a separate authenticated run. Keep credentials outside the repository.

For development, npm run deploy targets development. Use forge tunnel after installing the development app. Rebuild the UI after edits. Vite alone cannot supply Jira context.

## Release and rollback

1. Verify the target app ID and record the last working revision. Run the local verification commands on the release revision.
2. Run `forge deploy -e staging` and `forge install -e staging --product jira` on an approved test site. For an existing installation requiring an upgrade, use `forge install --upgrade -e staging --product jira`.
3. Open DevContext on an issue with rich text and both directions of links. Compare the displayed fields, score and destinations with Jira. Check an issue with empty fields, edit it, refresh and switch issues. Confirm the panel follows the new issue. Test keyboard navigation, narrow widths and both Jira themes.
4. Check with a restricted account that hidden issues and links remain hidden. Confirm retry after a failed request and review `forge logs -e staging` for unexpected errors or issue data. Stop if any check fails.
5. After release approval, run `forge deploy -e production` from the verified revision. Install on the approved site or upgrade as needed using the same install commands with production selected. Repeat the smoke checks and monitor `forge logs -e production`.
6. If errors increase or data looks incorrect, pause rollout. Rebuild the previous known-good revision in a clean checkout with the same app ID, rerun checks and redeploy to the affected environment. Verify the installation version and repeat the smoke checks. Review any permission changes separately before upgrading installations.

Keep .forge tunnel files and security-audit-artifacts local. If earlier revisions were shared, review their tunnel output for sensitive data and rotate any exposed credentials.
