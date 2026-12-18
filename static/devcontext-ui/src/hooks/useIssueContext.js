import { useCallback, useEffect, useState } from 'react';
import { getCurrentIssueKey, getIssueContext } from '../services/forge.service';

export function useIssueContext() {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });

  const load = useCallback(async () => {
    setState({ status: 'loading', data: null, error: null });
    try {
      const key = await getCurrentIssueKey();
      const data = await getIssueContext(key);
      setState({ status: 'ready', data, error: null });
    } catch (error) {
      setState({ status: 'error', data: null, error });
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { ...state, reload: load };
}
