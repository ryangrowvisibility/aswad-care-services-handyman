export default function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-10 px-6 border-t"
      style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        <div>
          <a
            href="#"
            className="font-[family-name:var(--font-manrope)] font-extrabold text-xl leading-none tracking-tight"
            style={{ color: "var(--bone)" }}
            aria-label="ASWAD Care Services — home"
          >
            ASWAD<span style={{ color: "var(--steel)" }}>.</span>
          </a>
          <p className="text-xs mt-2" style={{ color: "var(--bone-muted)" }}>
            Handyman & Property Services — Mississauga & GTA
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs" style={{ color: "var(--bone-muted)" }}>
          <a href="#services" className="transition-opacity hover:opacity-100">Services</a>
          <a href="#process" className="transition-opacity hover:opacity-100">Process</a>
          <a href="#testimonials" className="transition-opacity hover:opacity-100">Reviews</a>
          <a href="#faq" className="transition-opacity hover:opacity-100">FAQ</a>
          <a href="tel:9057811180" style={{ color: "var(--steel-light)" }}>905-781-1180</a>
        </div>

        <p className="text-xs" style={{ color: "var(--bone-faint)" }}>
          © {year} ASWAD Care Services
        </p>

      </div>
    </footer>
  );
}
