import { router } from '@forge/bridge';

export default function LinkedIssues({ links }) {
  return (
    <section className="dc-card">
      <div className="dc-row">
        <h3 className="dc-label">Linked issues</h3>
        <span className="dc-count">{links.length}</span>
      </div>
      {links.length === 0 ? (
        <p className="dc-empty">This issue isn't linked to any other issue yet.</p>
      ) : (
        <ul className="dc-list">
          {links.map((l) => (
            <li key={`${l.relation}-${l.key}`}>
              <button className="dc-link" onClick={() => router.open(`/browse/${l.key}`)}>
                <span className="dc-key">{l.key}</span>
                <span className="dc-link-summary">{l.summary}</span>
              </button>
              <span className="dc-relation">{l.relation}{l.status ? ` · ${l.status}` : ''}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
