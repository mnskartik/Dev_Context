import { useEffect, useState } from 'react';
import { getIssueContext } from '../services/forge.service';

export function useIssueContext() {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    let active = true;
    setState({ status: 'loading' });
    getIssueContext().then(
      data => { if (active) setState({ status: 'ready', data }); },
      error => { if (active) setState({ status: 'error', error }); },
    );
    return () => { active = false; };
  }, [attempt]);

  return { ...state, reload: () => setAttempt(value => value + 1) };
}
