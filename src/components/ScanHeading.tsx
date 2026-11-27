// Section heading revealed by a passing scan line (the same line that reads the badge in the intro).
export default function ScanHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scan-heading" tabIndex={-1}>
      <span className="scan-text">{children}</span>
      <span className="scan-line" aria-hidden="true" />
    </h2>
  );
}
