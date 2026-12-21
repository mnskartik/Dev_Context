import { afterEach, expect, it, vi } from 'vitest';
import { invoke } from '@forge/bridge';
import { getIssueContext } from './forge.service';

vi.mock('@forge/bridge', () => ({ invoke: vi.fn() }));
afterEach(() => vi.useRealTimers());

it('times out and allows a fresh request to succeed', async () => {
  vi.useFakeTimers();
  invoke.mockReturnValueOnce(new Promise(() => {}));
  const timedOut = expect(getIssueContext()).rejects.toMatchObject({ code: 'TIMEOUT' });
  await vi.advanceTimersByTimeAsync(15000);
  await timedOut;
  const data = { issue: { key: 'APP-1', components: [], labels: [] }, links: [], completeness: { checks: [] } };
  invoke.mockResolvedValueOnce({ success: true, data });
  expect(await getIssueContext()).toEqual(data);
  expect(invoke).toHaveBeenLastCalledWith('getIssueContext');
  expect(vi.getTimerCount()).toBe(0);
});

it('rejects malformed success responses', async () => {
  invoke.mockResolvedValueOnce({ success: true, data: {} });
  await expect(getIssueContext()).rejects.toThrow('Issue context unavailable');
});
