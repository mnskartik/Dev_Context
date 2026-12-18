import api, { route } from '@forge/api';

const ISSUE_FIELDS = [
  'summary', 'description', 'status', 'issuetype', 'priority', 'labels',
  'components', 'assignee', 'reporter', 'project', 'created', 'updated', 'issuelinks',
].join(',');

class JiraError extends Error {
  constructor(status, message) {
    super(message);
    this.code = status === 404 ? 'NOT_FOUND' : status === 403 ? 'FORBIDDEN' : 'JIRA_ERROR';
  }
}

async function requestJson(path) {
  // asUser: the current user's Jira permissions always apply.
  const res = await api.asUser().requestJira(path, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new JiraError(res.status, `Jira request failed (${res.status})`);
  return res.json();
}

export function fetchIssue(issueKey) {
  return requestJson(route`/rest/api/3/issue/${issueKey}?fields=${ISSUE_FIELDS}`);
}
