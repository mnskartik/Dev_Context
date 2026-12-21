import { getIssueOverview } from '../services/issue.service';
import { JiraError } from '../integrations/jira.client';
import { ok, fail } from '../utils/response.utils';

export function registerIssueResolvers(resolver) {
  resolver.define('getIssueContext', async ({ context }) => {
    const issue = context?.extension?.issue;
    const id = issue?.id ?? issue?.key;
    if (typeof id !== 'string' || !/^(?:[1-9]\d*|[A-Z][A-Z0-9_]*-[1-9]\d*)$/i.test(id)) {
      return fail('NO_ISSUE', 'Open a Jira issue to see its context.');
    }

    try {
      return ok(await getIssueOverview(id));
    } catch (error) {
      const code = error instanceof JiraError ? error.code : 'JIRA_ERROR';
      console.warn('getIssueContext failed', code);
      return fail(code, 'Unable to load issue context.');
    }
  });
}
