export default function IssueCard({ issue }) {
  const meta = [issue.type, issue.priority && `${issue.priority} priority`, issue.assignee || 'Unassigned']
    .filter(Boolean);
  return (
    <section className="dc-card">
      <div className="dc-row">
        <span className="dc-key">{issue.key}</span>
        <span className={`dc-pill is-${issue.statusCategory || 'new'}`}>{issue.status}</span>
      </div>
      <h2 className="dc-title">{issue.summary}</h2>
      <p className="dc-meta">{meta.join(' · ')}</p>
      {(issue.labels.length > 0 || issue.components.length > 0) && (
        <div className="dc-tags">
          {issue.components.map((c) => <span key={`c-${c}`} className="dc-tag is-component">{c}</span>)}
          {issue.labels.map((l) => <span key={`l-${l}`} className="dc-tag">{l}</span>)}
        </div>
      )}
    </section>
  );
}
