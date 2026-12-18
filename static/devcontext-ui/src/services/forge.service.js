import { invoke, view } from '@forge/bridge';

export async function getCurrentIssueKey() {
  const ctx = await view.getContext();
  return ctx?.extension?.issue?.key;
}

export async function getIssueContext(issueKey) {
  const res = await invoke('getIssueContext', { issueKey });
  if (!res?.success) {
    const err = new Error(res?.error?.message || 'Unknown error');
    err.code = res?.error?.code;
    throw err;
  }
  return res.data;
}
