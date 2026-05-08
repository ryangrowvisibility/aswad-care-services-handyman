export default function RatingStrip() {
  return (
    <div
      className="py-4 px-6 border-y flex items-center justify-center gap-6 flex-wrap"
      style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
    >
      <span style={{ color: "var(--steel)" }} className="text-sm tracking-wide">★★★★★</span>
      <span className="text-sm font-semibold" style={{ color: "var(--bone)" }}>5.0</span>
      <span className="text-sm" style={{ color: "var(--bone-muted)" }}>across 17 Google reviews</span>
      <span className="w-px h-4 hidden md:block" style={{ background: "var(--border)" }} aria-hidden="true" />
      <span className="text-sm" style={{ color: "var(--bone-muted)" }}>Mississauga · GTA · Free Estimates</span>
      <span className="w-px h-4 hidden md:block" style={{ background: "var(--border)" }} aria-hidden="true" />
      <span className="text-xs uppercase tracking-widest font-medium" style={{ color: "var(--steel)" }}>
        Trusted by property managers
      </span>
    </div>
  );
}
