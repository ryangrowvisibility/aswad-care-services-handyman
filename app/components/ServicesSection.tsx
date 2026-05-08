const services = [
  {
    num: "01",
    title: "Painting",
    desc: "Interior wall painting with thorough prep, priming, and clean finish work. Frank handles colour selection through to final coat — surfaces are protected, edges are sharp, and the result is clean.",
    tags: ["Interior", "Prep & Priming", "Clean Finish"],
    wide: true,
  },
  {
    num: "02",
    title: "Handyman Services",
    desc: "Furniture assembly, fixture installation, minor repairs, and general maintenance. Frank shows up on time and handles the job from start to clean-up.",
    tags: ["Repairs", "Fixtures", "Assembly"],
    wide: false,
  },
  {
    num: "03",
    title: "Property Inspections",
    desc: "Comprehensive walk-throughs for landlords and property managers. Frank identifies maintenance issues before they become expensive problems — a trusted resource for rental portfolio managers across Mississauga.",
    tags: ["Landlords", "Rental Properties", "Detailed Reports"],
    wide: false,
  },
  {
    num: "04",
    title: "Carpentry",
    desc: "Custom finish work, woodwork, and carpentry with high-quality results. Open to discussing options and adapting to what works best for the space.",
    tags: ["Finish Work", "Custom", "Woodwork"],
    wide: false,
  },
  {
    num: "05",
    title: "Plumbing Repairs",
    desc: "Leaky sink repair, faucet replacement, and minor plumbing fixes. Frank resolves common household plumbing issues without requiring a full plumber callout.",
    tags: ["Leaky Sinks", "Faucets", "Minor Repairs"],
    wide: false,
  },
  {
    num: "06",
    title: "Curtain & Blind Installation",
    desc: "Window covering installation done cleanly and level. Frank handles measurements, hardware mounting, and fitting so the finished result looks intentional.",
    tags: ["Curtains", "Blinds", "Hardware"],
    wide: false,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-28 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.22em] font-medium" style={{ color: "var(--steel)" }}>
                Services
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-[0.92]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "var(--bone)", letterSpacing: "-0.03em" }}
            >
              One call,
              <br />
              <span style={{ color: "var(--steel)" }}>many fixes.</span>
            </h2>
          </div>
          <p className="md:max-w-sm text-sm leading-relaxed" style={{ color: "var(--bone-muted)" }}>
            Painting, carpentry, property inspections, and home repairs across Mississauga and the GTA. Frank handles the full list.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Wide first card */}
          <div
            className="md:col-span-2 lg:col-span-3 p-10 rounded-sm fade-up card-lift"
            style={{ background: "var(--bg-raised)", border: "1px solid var(--border)" }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div
                  className="font-[family-name:var(--font-manrope)] font-extrabold text-5xl mb-4 leading-none"
                  style={{ color: "oklch(0.60 0.14 230 / 0.15)" }}
                >
                  01
                </div>
                <h3
                  className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl mb-1"
                  style={{ color: "var(--bone)", letterSpacing: "-0.02em" }}
                >
                  {services[0].title}
                </h3>
              </div>
              <div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--bone-muted)" }}>
                  {services[0].desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {services[0].tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] rounded-sm"
                      style={{
                        background: "oklch(0.60 0.14 230 / 0.12)",
                        color: "var(--steel-light)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Remaining cards */}
          {services.slice(1).map((s, i) => (
            <div
              key={s.num}
              className="p-8 rounded-sm fade-up card-lift"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", animationDelay: `${(i + 1) * 60}ms` }}
            >
              <div
                className="font-[family-name:var(--font-manrope)] font-extrabold text-4xl mb-4 leading-none"
                style={{ color: "oklch(0.60 0.14 230 / 0.12)" }}
              >
                {s.num}
              </div>
              <h3
                className="font-[family-name:var(--font-manrope)] font-extrabold text-xl mb-3"
                style={{ color: "var(--bone)", letterSpacing: "-0.02em" }}
              >
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--bone-muted)" }}>
                {s.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] rounded-sm"
                    style={{
                      background: "oklch(0.60 0.14 230 / 0.08)",
                      color: "var(--steel-light)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
