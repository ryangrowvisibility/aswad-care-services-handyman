const testimonials = [
  {
    quote:
      "Frank is reliable, honest, and talented across multiple handyman jobs. As a property manager, I call Frank whenever there are tenant maintenance issues — he shows up, handles it, and I don't have to follow up.",
    name: "Janet L.",
    location: "Mississauga",
    service: "Painting & Property Inspection",
    stars: 5,
  },
  {
    quote:
      "A true gentleman who extends himself to provide quality services. Frank advises clients in their best interest — he doesn't just do the job, he makes sure you understand what you're getting.",
    name: "Jai K.",
    location: "GTA",
    service: "General Handyman",
    stars: 5,
  },
  {
    quote:
      "High-quality finish work on a carpentry project. Frank was polite, reliable, and very open to discussing options. The result was exactly what we hoped for.",
    name: "Shoa U.",
    location: "Mississauga",
    service: "Carpentry",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-28 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.22em] font-medium" style={{ color: "var(--steel)" }}>
              Reviews
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-[0.92]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "var(--bone)", letterSpacing: "-0.03em" }}
            >
              5.0 stars.
              <br />
              <span style={{ color: "var(--steel)" }}>17 reviews.</span>
            </h2>
            <p className="md:max-w-xs text-sm leading-relaxed" style={{ color: "var(--bone-muted)" }}>
              Property managers, homeowners, and businesses across the GTA — they all come back.
            </p>
          </div>
        </div>

        {/* Featured testimonial */}
        <div
          className="p-10 mb-4 rounded-sm fade-up"
          style={{ background: "var(--bg-raised)", border: "1px solid var(--border)" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <div className="flex gap-1 mb-6" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} style={{ color: "var(--steel)" }}>★</span>
                ))}
              </div>
              <blockquote
                className="font-[family-name:var(--font-manrope)] font-medium leading-[1.45] mb-8"
                style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)", color: "var(--bone)" }}
              >
                &ldquo;{testimonials[0].quote}&rdquo;
              </blockquote>
              <div>
                <div className="text-sm font-semibold" style={{ color: "var(--bone)" }}>
                  {testimonials[0].name}
                  <span className="font-normal ml-2" style={{ color: "var(--bone-muted)" }}>— {testimonials[0].location}</span>
                </div>
                <div className="text-xs uppercase tracking-widest mt-1" style={{ color: "var(--bone-muted)" }}>
                  {testimonials[0].service}
                </div>
              </div>
            </div>
            <div className="flex items-end">
              <p className="text-xs uppercase tracking-[0.18em] font-medium" style={{ color: "oklch(0.60 0.14 230 / 0.5)" }}>
                Google Review · Verified
              </p>
            </div>
          </div>
        </div>

        {/* Two remaining cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.slice(1).map((t, i) => (
            <div
              key={t.name}
              className="p-8 rounded-sm fade-up"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", animationDelay: `${(i + 1) * 60}ms` }}
            >
              <div className="flex gap-0.5 mb-5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} style={{ color: "var(--steel)" }}>★</span>
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--bone-muted)" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <div className="text-sm font-semibold" style={{ color: "var(--bone)" }}>
                  {t.name}
                  <span className="font-normal ml-2" style={{ color: "var(--bone-muted)" }}>— {t.location}</span>
                </div>
                <div className="text-xs uppercase tracking-widest mt-1" style={{ color: "var(--bone-muted)" }}>
                  {t.service}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
