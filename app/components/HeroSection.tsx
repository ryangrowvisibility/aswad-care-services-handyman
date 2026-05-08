import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[100dvh] flex flex-col justify-center pt-16"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

          {/* Left: Text */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
              <span
                className="text-xs uppercase tracking-[0.22em] font-medium"
                style={{ color: "var(--steel)" }}
              >
                Mississauga & GTA Handyman
              </span>
            </div>

            {/* Display headline — Manrope ExtraBold */}
            <h1
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-[0.90] mb-8"
              style={{
                fontSize: "clamp(3.2rem, 8vw, 7rem)",
                color: "var(--bone)",
                letterSpacing: "-0.03em",
              }}
            >
              Done right.
              <br />
              <span style={{ color: "var(--steel)" }}>Done once.</span>
            </h1>

            <p
              className="text-base leading-relaxed max-w-md mb-10"
              style={{ color: "var(--bone-muted)" }}
            >
              Frank at ASWAD Care Services handles painting, carpentry, property inspections, and home repairs across Mississauga and the GTA. Trusted by property managers. 5.0 stars across 17 Google reviews.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <a
                href="tel:9057811180"
                className="inline-flex items-center gap-3 px-7 py-4 text-sm font-semibold transition-all duration-200 hover:opacity-85 active:scale-[0.97]"
                style={{
                  background: "var(--steel)",
                  color: "var(--bone)",
                  borderRadius: "4px",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.45-1.45a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                </svg>
                905-781-1180
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-4 text-sm font-medium border transition-all duration-200 hover:opacity-60"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--bone-muted)",
                  borderRadius: "4px",
                  borderWidth: "1.5px",
                }}
              >
                Our Services
              </a>
            </div>

            {/* Trust stats */}
            <div className="flex flex-wrap gap-10 pt-8 border-t" style={{ borderColor: "var(--rule)" }}>
              {[
                { v: "5.0★", l: "Google Rating" },
                { v: "17", l: "Reviews" },
                { v: "Free", l: "Estimates" },
              ].map((s) => (
                <div key={s.l}>
                  <div
                    className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl"
                    style={{ color: "var(--bone)", letterSpacing: "-0.02em" }}
                  >
                    {s.v}
                  </div>
                  <div className="text-xs uppercase tracking-widest mt-0.5" style={{ color: "var(--bone-muted)" }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photo */}
          <div className="relative">
            <div
              className="absolute -inset-4 pointer-events-none rounded-lg"
              style={{ border: "1px solid var(--border)" }}
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-sm" style={{ aspectRatio: "4/5" }}>
              <Image
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAESKKxHJxAlhvzsXxT8GoUKDWRicDnhTiRFJuxKFtbcUwpMbdJ-pKAJQte2EZ5MfjMlmArccv7qIumFmZ4it6IaVS1AYRiY9cgo74D0h8VWBBId6Jd4-ereUPlddcAj95T-XUxMkA=w800-h600-k-no"
                alt="ASWAD Care Services — professional handyman work in Mississauga"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Caption overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 px-6 py-5"
                style={{ background: "oklch(0.08 0.018 255 / 0.90)", backdropFilter: "blur(8px)" }}
              >
                <p
                  className="font-[family-name:var(--font-manrope)] font-medium text-sm leading-snug"
                  style={{ color: "var(--bone)" }}
                >
                  &ldquo;Frank is reliable, honest, and talented across multiple handyman jobs.&rdquo;
                </p>
                <span className="text-xs mt-1 block" style={{ color: "var(--steel-light)" }}>
                  Janet L. — Property Manager, Mississauga
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
