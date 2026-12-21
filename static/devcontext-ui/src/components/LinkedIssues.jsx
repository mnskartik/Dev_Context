import { useState } from 'react';
import { router } from '@forge/bridge';

export default function LinkedIssues({ links }) {
  const [failed, setFailed] = useState(false);
  async function openIssue(key) {
    setFailed(false);
    try {
      await router.open(`/browse/${encodeURIComponent(key)}`);
    } catch {
      setFailed(true);
    }
  }

  return (
    <section className="dc-card">
      <div className="dc-row">
        <h3 className="dc-label">Linked issues</h3>
        <span className="dc-count">{links.length}</span>
      </div>
      {failed && <p role="alert">Could not open the linked issue. Try again.</p>}
      {links.length === 0 ? (
        <p className="dc-empty">This issue isn't linked to any other issue yet.</p>
      ) : (
        <ul className="dc-list">
          {links.map((l) => (
            <li key={`${l.relation}-${l.key}`}>
              <button className="dc-link" onClick={() => openIssue(l.key)}>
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
