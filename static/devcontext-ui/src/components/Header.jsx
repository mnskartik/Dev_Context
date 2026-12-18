export default function Header({ connected }) {
  return (
    <header className="dc-header">
      <div className="dc-brand">
        <span className="dc-logo" aria-hidden>◆</span>
        <span>DevContext</span>
      </div>
      <span className={`dc-status ${connected ? 'is-on' : ''}`}>
        <span className="dc-dot" aria-hidden />
        {connected ? 'Connected' : 'Connecting…'}
      </span>
    </header>
  );
}
