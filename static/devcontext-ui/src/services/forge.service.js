import { invoke } from '@forge/bridge';

export async function getIssueContext() {
  let timer;
  try {
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => reject(Object.assign(new Error(), { code: 'TIMEOUT' })), 15000);
    });
    const result = await Promise.race([invoke('getIssueContext'), deadline]);
    const data = result?.data;
    if (!result?.success || !data?.issue?.key || !Array.isArray(data.issue.labels)
      || !Array.isArray(data.issue.components) || !Array.isArray(data.links)
      || !Array.isArray(data.completeness?.checks)) {
      throw Object.assign(new Error('Issue context unavailable'), { code: result?.error?.code });
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}
