const MESSAGES = {
  FORBIDDEN: "You don't have permission to view this issue's details.",
  NOT_FOUND: "This issue couldn't be found. It may have been moved or deleted.",
  NO_ISSUE: 'Open a Jira issue to see its context.',
};

export default function ErrorState({ error, onRetry }) {
  return (
    <section className="dc-card dc-error" role="alert">
      <h3 className="dc-label">Couldn't load context</h3>
      <p>{MESSAGES[error?.code] || error?.message || 'Something went wrong.'}</p>
      <button className="dc-button" onClick={onRetry}>Try again</button>
    </section>
  );
}
