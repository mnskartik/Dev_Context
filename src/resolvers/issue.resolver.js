import { getIssueOverview } from '../services/issue.service';
import { ok, fail } from '../utils/response.utils';

export function registerIssueResolvers(resolver) {
  resolver.define('getIssueContext', async ({ payload, context }) => {
    // Prefer the issue the panel is rendered on; the payload key is a fallback.
    const issueKey = context?.extension?.issue?.key || payload?.issueKey;
    if (!issueKey) return fail('NO_ISSUE', 'No Jira issue in context.');

    try {
      return ok(await getIssueOverview(issueKey));
    } catch (err) {
      console.error('getIssueContext failed', issueKey, err);
      return fail(err.code || 'JIRA_ERROR', err.message);
    }
  });
}
