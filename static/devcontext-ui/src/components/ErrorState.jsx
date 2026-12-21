const MESSAGES = {
  UNAUTHORIZED: 'Sign in to Jira and reopen this panel.',
  RATE_LIMITED: 'Jira is handling too many requests. Wait a moment before retrying.',
  TIMEOUT: 'Jira took too long to respond. Please try again.',
  FORBIDDEN: "You don't have permission to view this issue's details.",
  NOT_FOUND: "This issue couldn't be found. It may have been moved or deleted.",
  NO_ISSUE: 'Open a Jira issue to see its context.',
};

export default function ErrorState({ error, onRetry }) {
  return (
    <section className="dc-card dc-error" role="alert">
      <h3 className="dc-label">Couldn't load context</h3>
      <p>{Object.hasOwn(MESSAGES, error?.code) ? MESSAGES[error.code] : 'Unable to reach Jira. Please try again.'}</p>
      <button className="dc-button" onClick={onRetry}>Try again</button>
    </section>
  );
}
