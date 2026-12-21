import Header from '../components/Header';
import IssueCard from '../components/IssueCard';
import ContextScore from '../components/ContextScore';
import LinkedIssues from '../components/LinkedIssues';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { useIssueContext } from '../hooks/useIssueContext';

export default function IssueContext() {
  const { status, data, error, reload } = useIssueContext();

  return (
    <main className="dc-app">
      <Header status={status} onRefresh={reload} />
      {status === 'loading' && <LoadingState />}
      {status === 'error' && <ErrorState error={error} onRetry={reload} />}
      {status === 'ready' && (
        <div className="dc-stack">
          <IssueCard issue={data.issue} />
          <ContextScore {...data.completeness} />
          <LinkedIssues links={data.links} />
        </div>
      )}
    </main>
  );
}
