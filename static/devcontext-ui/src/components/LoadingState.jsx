export default function LoadingState() {
  return (
    <div className="dc-stack" aria-busy="true" aria-label="Loading issue context">
      <div className="dc-skeleton" style={{ height: 96 }} />
      <div className="dc-skeleton" style={{ height: 120 }} />
      <div className="dc-skeleton" style={{ height: 80 }} />
    </div>
  );
}
