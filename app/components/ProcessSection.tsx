const steps = [
  {
    num: "01",
    title: "Free Estimate",
    desc: "Frank visits the property, reviews the scope, and provides a clear quote. No vague ranges — you know the number before any work starts.",
  },
  {
    num: "02",
    title: "Planning the Approach",
    desc: "Frank advises on the best method for the job — materials, sequence, and any considerations specific to the space. He doesn't just do the work, he makes sure you understand the approach.",
  },
  {
    num: "03",
    title: "Prep Work",
    desc: "All surfaces are prepared, protected, and ready before tools come out. Proper prep is what separates a long-lasting result from a short-term fix.",
  },
  {
    num: "04",
    title: "Execution",
    desc: "Frank shows up on time and works through the job systematically. No half-days, no disappearing — the work gets done as quoted.",
  },
  {
    num: "05",
    title: "Final Inspection",
    desc: "Every job ends with a walk-through. Frank checks his own work against the scope, handles any touch-ups on the spot, and doesn't leave until you're satisfied.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-28 px-6" style={{ background: "var(--bg-raised)" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.22em] font-medium" style={{ color: "var(--steel)" }}>
                Process
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-[0.92]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "var(--bone)", letterSpacing: "-0.03em" }}
            >
              How Frank
              <br />
              <span style={{ color: "var(--steel)" }}>works.</span>
            </h2>
          </div>
          <p className="md:max-w-sm text-sm leading-relaxed" style={{ color: "var(--bone-muted)" }}>
            Five steps from estimate to sign-off. Frank communicates clearly at every stage.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="p-7 rounded-sm fade-up"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", animationDelay: `${i * 60}ms` }}
            >
              <div
                className="font-[family-name:var(--font-manrope)] font-extrabold text-3xl mb-5 leading-none"
                style={{ color: "oklch(0.60 0.14 230 / 0.18)" }}
              >
                {step.num}
              </div>
              <h3
                className="font-[family-name:var(--font-manrope)] font-bold text-base mb-3"
                style={{ color: "var(--bone)", letterSpacing: "-0.01em" }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--bone-muted)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div
          className="mt-8 p-10 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{ background: "var(--steel-dark)", border: "1px solid oklch(0.60 0.14 230 / 0.3)" }}
        >
          <div>
            <p
              className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl leading-tight"
              style={{ color: "var(--bone)", letterSpacing: "-0.02em" }}
            >
              Ready to book?
            </p>
            <p className="text-sm mt-1" style={{ color: "oklch(0.93 0.010 85 / 0.6)" }}>
              Free estimates across Mississauga and the GTA.
            </p>
          </div>
          <a
            href="tel:9057811180"
            className="inline-flex items-center gap-3 px-7 py-4 text-sm font-semibold transition-all duration-200 hover:opacity-85 active:scale-[0.97] flex-shrink-0"
            style={{ background: "var(--bone)", color: "var(--bg)", borderRadius: "4px" }}
          >
            905-781-1180
          </a>
        </div>

      </div>
    </section>
  );
}
