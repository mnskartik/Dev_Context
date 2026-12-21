export default function Header({ status, onRefresh }) {
  const connected = status === 'ready';
  return (
    <header className="dc-header">
      <div className="dc-brand">
        <span className="dc-logo" aria-hidden>◆</span>
        <span>DevContext</span>
      </div>
      <span role="status" className={`dc-status ${connected ? 'is-on' : ''}`}>
        <span className="dc-dot" aria-hidden />
        {connected ? 'Connected' : status === 'error' ? 'Unavailable' : 'Connecting…'}
        {connected && <button className="dc-button" onClick={onRefresh}>Refresh</button>}
      </span>
    </header>
  );
}
