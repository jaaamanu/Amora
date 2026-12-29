export default function Logo({ className = "" }) {
  return (
    <a href="/" aria-label="Amora home" className={`inline-flex items-center gap-3 ${className}`}>
      <img src="/amora-icon.svg" alt="" className="h-11 w-11" />
      <span>Amora</span>
    </a>
  );
}
