import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import api from '@forge/api';
import { handler } from '../src/index';

const requestJira = vi.fn();

const invoke = (issue) => handler({
  call: { functionKey: 'getIssueContext', payload: { issueKey: 'OTHER-2' } },
  context: { extension: { issue } },
});

beforeEach(() => {
  requestJira.mockReset();
  vi.spyOn(api, 'asUser').mockReturnValue({ requestJira });
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

it.each([null, { key: '../bad' }, { id: '123?x' }])('rejects invalid context %j even with a payload', async issue => {
  expect(await invoke(issue)).toMatchObject({ success: false, error: { code: 'NO_ISSUE' } });
  expect(requestJira).not.toHaveBeenCalled();
});

it('uses the panel ID, tolerates sparse Jira fields and requests only needed data', async () => {
  requestJira.mockResolvedValue(Response.json({ key: 'A-1', fields: { issuelinks: null, components: [null] } }));
  const result = await invoke({ id: '123', key: 'A-1' });
  expect(result.data).toMatchObject({ links: [], completeness: { score: 0 }, issue: { labels: [], components: [] } });
  const url = decodeURIComponent(requestJira.mock.calls[0][0].value);
  expect(url).toContain('/rest/api/3/issue/123?fields=');
  expect(url).not.toMatch(/reporter|project|created|updated/);
});

it('scores multi-paragraph criteria and preserves both link directions without sending the description', async () => {
  const content = ['Given private text', 'When the owner clicks', 'Then the panel opens'].map(text =>
    ({ type: 'paragraph', content: [{ type: 'text', text }] }));
  requestJira.mockResolvedValue(Response.json({ key: 'APP-2', fields: {
    description: { type: 'doc', content }, components: [{ name: 'UI' }], labels: ['ready'],
    issuelinks: [null, {}, { outwardIssue: { key: 'A-1' }, type: { outward: 'blocks' } },
      { inwardIssue: { key: 'B-2' }, type: { inward: 'blocked by' } }],
  } }));
  const result = await invoke({ key: 'APP-2' });
  expect(result.data.completeness.score).toBe(100);
  expect(result.data.links.map(link => link.relation)).toEqual(['blocks', 'blocked by']);
  expect(JSON.stringify(result)).not.toContain('private text');
});

it.each([[401, 'UNAUTHORIZED'], [403, 'FORBIDDEN'], [404, 'NOT_FOUND'], [429, 'RATE_LIMITED'], [503, 'JIRA_ERROR']])(
  'maps HTTP %i to a safe error', async (status, code) => {
    requestJira.mockResolvedValue(new Response('private', { status }));
    expect(await invoke({ key: 'A-1' })).toMatchObject({ success: false, error: { code } });
  });

it('redacts unexpected exceptions and issue identifiers', async () => {
  requestJira.mockRejectedValue(new Error('private details'));
  const result = await invoke({ key: 'SECRET-1' });
  expect(result.error.code).toBe('JIRA_ERROR');
  expect(console.warn).toHaveBeenCalledWith('getIssueContext failed', 'JIRA_ERROR');
  expect(JSON.stringify(result)).not.toMatch(/private|SECRET/);
});
