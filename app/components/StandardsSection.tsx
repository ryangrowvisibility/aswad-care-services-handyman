const standards = [
  {
    label: "Shows Up on Time",
    desc: "Frank arrives when scheduled. Property managers specifically rely on this — no chasing, no follow-ups, no excuses.",
  },
  {
    label: "Honest Advice",
    desc: "If a quick fix will outlast an expensive solution, Frank will say so. He advises clients in their best interest, not in the interest of a larger invoice.",
  },
  {
    label: "Proper Preparation",
    desc: "Every job is prepped correctly before work starts. That's why the finish lasts.",
  },
  {
    label: "Open Communication",
    desc: "Frank discusses options and explains the approach before proceeding. No surprises mid-job.",
  },
];

export default function StandardsSection() {
  return (
    <section
      className="py-20 px-6"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.22em] font-medium" style={{ color: "var(--steel)" }}>
              How We Work
            </span>
          </div>
          <p className="md:max-w-sm text-sm leading-relaxed" style={{ color: "var(--bone-muted)" }}>
            The things clients mention in every review — not coincidence, just Frank&rsquo;s standard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {standards.map((s, i) => (
            <div
              key={s.label}
              className="p-8 rounded-sm fade-up card-lift"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", animationDelay: `${i * 60}ms` }}
            >
              <div
                className="w-6 h-px mb-6"
                style={{ background: "var(--steel)" }}
                aria-hidden="true"
              />
              <h3
                className="font-[family-name:var(--font-manrope)] font-bold text-lg mb-3 leading-snug"
                style={{ color: "var(--bone)", letterSpacing: "-0.01em" }}
              >
                {s.label}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--bone-muted)" }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
