import { fetchIssue } from '../integrations/jira.client';
import { adfToText } from '../utils/text.utils';

const isName = (value) => typeof value === 'string' && value.trim().length > 0;

function normalizeLinks(links = []) {
  return (Array.isArray(links) ? links : [])
    .map((l) => {
      const other = l?.outwardIssue || l?.inwardIssue;
      if (typeof other?.key !== 'string' || !other.key) return null;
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
  // Scan once, including across ADF paragraphs.
  const steps = ['given', 'when', 'then'];
  let step = 0;
  for (const [word] of description.matchAll(/\b(?:given|when|then)\b/gi)) {
    if (word.toLowerCase() === steps[step]) step++;
    if (step === steps.length) break;
  }
  const checks = [
    { id: 'description', label: 'Has a description', passed: description.trim().length > 40 },
    { id: 'acceptance', label: 'Lists acceptance criteria', passed: /\bacceptance\s+criteria\b/i.test(description) || step === steps.length },
    { id: 'labels', label: 'Has labels', passed: labels.length > 0 },
    { id: 'components', label: 'Has components', passed: components.length > 0 },
    { id: 'links', label: 'Linked to related issues', passed: links.length > 0 },
  ];
  const score = Math.round((checks.filter((c) => c.passed).length / checks.length) * 100);
  return { score, checks };
}

export async function getIssueOverview(issueKey) {
  const raw = await fetchIssue(issueKey);
  if (!raw?.key || !raw.fields || typeof raw.fields !== 'object') throw new Error('Invalid issue');
  const f = raw.fields;
  const description = adfToText(f.description);
  const labels = Array.isArray(f.labels) ? f.labels.filter(isName) : [];
  const components = Array.isArray(f.components) ? f.components.map((c) => c?.name).filter(isName) : [];
  const links = normalizeLinks(f.issuelinks);

  return {
    issue: {
      key: raw.key,
      summary: f.summary,
      status: f.status?.name,
      statusCategory: f.status?.statusCategory?.key,
      type: f.issuetype?.name,
      priority: f.priority?.name,
      labels,
      components,
      assignee: f.assignee?.displayName || null,
    },
    links,
    completeness: completeness({ description, labels, components, links }),
  };
}
