import api, { route } from '@forge/api';

const ISSUE_FIELDS = [
  'summary', 'description', 'status', 'issuetype', 'priority', 'labels',
  'components', 'assignee', 'issuelinks',
].join(',');

export class JiraError extends Error {
  constructor(status) {
    super('Jira request failed');
    this.code = new Map([
      [401, 'UNAUTHORIZED'], [403, 'FORBIDDEN'], [404, 'NOT_FOUND'], [429, 'RATE_LIMITED'],
    ]).get(status) || 'JIRA_ERROR';
  }
}

export async function fetchIssue(id) {
  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${id}?fields=${ISSUE_FIELDS}`,
    { headers: { Accept: 'application/json' } },
  );
  if (!response.ok) throw new JiraError(response.status);
  return response.json();
}
