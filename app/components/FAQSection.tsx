"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Do you offer free estimates?",
    a: "Yes. Frank visits the property, reviews the full scope, and provides a written quote at no charge. You get a clear number before any work begins.",
  },
  {
    q: "What areas do you serve?",
    a: "ASWAD Care Services covers Mississauga and the broader GTA. If you're unsure whether Frank covers your area, call and ask — it takes 30 seconds.",
  },
  {
    q: "Do you work with property managers?",
    a: "Yes — and this is one of Frank's specialties. Property managers across Mississauga use ASWAD for tenant maintenance issues because Frank shows up reliably and handles problems without needing to be managed.",
  },
  {
    q: "How quickly can you start a job?",
    a: "Availability varies by scope and schedule. Contact Frank directly for current availability — response times are fast.",
  },
  {
    q: "Can you handle multiple trades on one job?",
    a: "Yes. ASWAD covers painting, handyman repairs, carpentry, plumbing fixes, and property inspections. Many clients hire Frank for a combination of tasks rather than scheduling multiple contractors.",
  },
  {
    q: "What does a property inspection include?",
    a: "Frank walks the property systematically and identifies maintenance issues — plumbing, painting, fixtures, structural wear — and provides a summary of what needs attention and in what order. This service is especially popular with landlords managing rental units.",
  },
  {
    q: "Do you provide a warranty on your work?",
    a: "Frank stands behind his work. If something isn't right after the job is done, call and he'll come back to address it. The details are discussed at the estimate stage.",
  },
  {
    q: "Are you insured?",
    a: "Yes. ASWAD Care Services carries liability insurance. Documentation is available on request.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 px-6" style={{ background: "var(--bg-raised)" }}>
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.22em] font-medium" style={{ color: "var(--steel)" }}>
              FAQ
            </span>
          </div>
          <h2
            className="font-[family-name:var(--font-manrope)] font-extrabold leading-[0.92]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--bone)", letterSpacing: "-0.03em" }}
          >
            Common
            <br />
            <span style={{ color: "var(--steel)" }}>questions.</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="border-t" style={{ borderColor: "var(--border)" }}>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
              <button
                className="w-full flex items-center justify-between py-5 text-left gap-6 transition-opacity duration-200 hover:opacity-70"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-sm font-semibold leading-snug" style={{ color: "var(--bone)" }}>
                  {faq.q}
                </span>
                <span
                  className="flex-shrink-0 text-lg leading-none transition-transform duration-200"
                  style={{
                    color: "var(--steel)",
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              {open === i && (
                <p className="text-sm leading-relaxed pb-6" style={{ color: "var(--bone-muted)" }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
