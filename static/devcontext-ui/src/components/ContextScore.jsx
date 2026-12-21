export default function ContextScore({ score, checks }) {
  const tone = score >= 80 ? 'good' : score >= 50 ? 'warn' : 'bad';
  return (
    <section className="dc-card">
      <div className="dc-row">
        <h3 className="dc-label">Issue completeness</h3>
        <span className={`dc-score is-${tone}`}>{score}%</span>
      </div>
      <div className="dc-bar"><div className={`dc-bar-fill is-${tone}`} style={{ width: `${score}%` }} /></div>
      <ul className="dc-checks">
        {checks.map((c) => (
          <li key={c.id} className={c.passed ? 'is-pass' : 'is-miss'}>
            <span aria-hidden>{c.passed ? '✓' : '○'}</span> <span className="dc-sr">{c.passed ? 'Passed' : 'Missing'}. </span>{c.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
