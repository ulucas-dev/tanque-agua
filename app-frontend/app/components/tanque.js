export default function tanque({ situacao }) {
  return (
    <div className={`tank tank-${situacao}`} aria-hidden="true">
      <div className="water"></div>
    </div>
  );
}
 