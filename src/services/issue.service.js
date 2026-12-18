import { fetchIssue } from '../integrations/jira.client';
import { adfToText } from '../utils/text.utils';

function normalizeLinks(links = []) {
  return links
    .map((l) => {
      const other = l.outwardIssue || l.inwardIssue;
      if (!other) return null;
      return {
        key: other.key,
        summary: other.fields?.summary,
        status: other.fields?.status?.name,
        relation: l.outwardIssue ? l.type?.outward : l.type?.inward,
      };
    })
    .filter(Boolean);
}

// Rule-based and fully transparent: each check is returned so the UI can show why.
function completeness({ description, labels, components, links }) {
  const checks = [
    { id: 'description', label: 'Has a description', passed: description.trim().length > 40 },
    { id: 'acceptance', label: 'Lists acceptance criteria', passed: /acceptance criteria|given .* when .* then/i.test(description) },
    { id: 'labels', label: 'Has labels', passed: labels.length > 0 },
    { id: 'components', label: 'Has components', passed: components.length > 0 },
    { id: 'links', label: 'Linked to related issues', passed: links.length > 0 },
  ];
  const score = Math.round((checks.filter((c) => c.passed).length / checks.length) * 100);
  return { score, checks };
}

export async function getIssueOverview(issueKey) {
  const raw = await fetchIssue(issueKey);
  const f = raw.fields || {};
  const description = adfToText(f.description);
  const labels = f.labels || [];
  const components = (f.components || []).map((c) => c.name);
  const links = normalizeLinks(f.issuelinks);

  return {
    issue: {
      key: raw.key,
      summary: f.summary,
      description,
      status: f.status?.name,
      statusCategory: f.status?.statusCategory?.key,
      type: f.issuetype?.name,
      priority: f.priority?.name,
      labels,
      components,
      assignee: f.assignee?.displayName || null,
      reporter: f.reporter?.displayName || null,
      project: { key: f.project?.key, name: f.project?.name },
      created: f.created,
      updated: f.updated,
    },
    links,
    completeness: completeness({ description, labels, components, links }),
  };
}
