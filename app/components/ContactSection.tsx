export default function ContactSection() {
  return (
    <section id="contact" className="py-28 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: contact info */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.22em] font-medium" style={{ color: "var(--steel)" }}>
                Contact
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-[0.92] mb-10"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "var(--bone)", letterSpacing: "-0.03em" }}
            >
              Get a free
              <br />
              <span style={{ color: "var(--steel)" }}>estimate.</span>
            </h2>

            <a
              href="tel:9057811180"
              className="inline-flex items-center gap-4 mb-12 group"
            >
              <span
                className="font-[family-name:var(--font-manrope)] font-extrabold transition-opacity duration-200 group-hover:opacity-60"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "var(--bone)", letterSpacing: "-0.03em" }}
              >
                905-781-1180
              </span>
            </a>

            <div className="space-y-5 text-sm" style={{ color: "var(--bone-muted)" }}>
              <div className="flex gap-3">
                <span className="font-semibold w-28 flex-shrink-0" style={{ color: "var(--bone)" }}>Area</span>
                <span>Mississauga & GTA</span>
              </div>
              <div className="flex gap-3">
                <span className="font-semibold w-28 flex-shrink-0" style={{ color: "var(--bone)" }}>Estimates</span>
                <span>Free, on-site, no obligation</span>
              </div>
              <div className="flex gap-3">
                <span className="font-semibold w-28 flex-shrink-0" style={{ color: "var(--bone)" }}>Rating</span>
                <span>5.0 ★ across 17 Google reviews</span>
              </div>
              <div className="flex gap-3">
                <span className="font-semibold w-28 flex-shrink-0" style={{ color: "var(--bone)" }}>Speciality</span>
                <span>Trusted by property managers</span>
              </div>
            </div>
          </div>

          {/* Right: map embed */}
          <div
            className="relative overflow-hidden rounded-sm"
            style={{ aspectRatio: "4/3", border: "1px solid var(--border)" }}
          >
            <iframe
              title="ASWAD Care Services — Mississauga and GTA service area"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d184855.73993977098!2d-79.78406!3d43.5890452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b469fe76b8607%3A0x3b09e4a8bae6e0a5!2sMississauga%2C%20ON!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
