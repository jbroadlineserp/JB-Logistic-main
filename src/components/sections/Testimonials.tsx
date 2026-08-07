import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight, Building2, MapPin } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { EASE } from "@/lib/motion";

const testimonials = [
  {
    quote:
      "JB Roadliiness has been our backbone for LPG distribution across Maharashtra and Gujarat for over six years. Their dispatch coordination is flawless — every cylinder reaches our depots on schedule, every single time.",
    name: "Suresh Patil",
    role: "Plant Logistics Lead",
    company: "IndianOil Corporation",
    location: "Pune, Maharashtra",
    rating: 5,
    years: "6 years",
    highlight: "Zero missed delivery windows in 6 years",
  },
  {
    quote:
      "The level of documentation and compliance JB Roadliiness maintains is unmatched. Their safety record and PESO-compliant fleet gave us the confidence to expand LPG cylinder transport to three new states.",
    name: "Anita Reddy",
    role: "Supply Chain Director",
    company: "Bharat Petroleum",
    location: "Hyderabad, Telangana",
    rating: 5,
    years: "4 years",
    highlight: "Expanded operations across 3 new states",
  },
  {
    quote:
      "Their dispatch desk operates like an extension of our own team. Real-time route updates, proactive communication, and a fleet that's always audit-ready. JB Roadliiness sets the gold standard in industrial transport.",
    name: "Rajeev Menon",
    role: "Head of Operations",
    company: "Hindustan Petroleum",
    location: "Chennai, Tamil Nadu",
    rating: 5,
    years: "5 years",
    highlight: "98.9% on-time rate across 5 years",
  },
  {
    quote:
      "We shifted our entire 84-city LPG transport network to JB Roadliiness after a rigorous vendor evaluation. Their professionalism, vehicle condition standards, and driver training protocols are genuinely industry-leading.",
    name: "Vikram Singh",
    role: "VP Logistics & Distribution",
    company: "Reliance Industries",
    location: "Mumbai, Maharashtra",
    rating: 5,
    years: "3 years",
    highlight: "Manages our full 84-city distribution network",
  },
  {
    quote:
      "Hazardous goods transport demands precision and trust. JB Roadliiness has consistently delivered both. Their GPS-monitored fleet, rigorous driver certifications, and 24/7 response team give us complete peace of mind.",
    name: "Priya Chandrasekaran",
    role: "Safety & Compliance Manager",
    company: "Aegis Logistics",
    location: "Bengaluru, Karnataka",
    rating: 5,
    years: "2 years",
    highlight: "Zero safety incidents in 2 years of partnership",
  },
  {
    quote:
      "From the first consultation to day-to-day operations, the JB Roadliiness team brings exceptional dedication. Their knowledge of LPG logistics regulations across states saved us months of compliance groundwork.",
    name: "Arjun Tiwari",
    role: "General Manager, Procurement",
    company: "GAIL India",
    location: "Delhi, NCR",
    rating: 5,
    years: "7 years",
    highlight: "Our longest-serving logistics partner",
  },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const next = useCallback(() => setIdx((i) => (i + 1) % testimonials.length), []);
  const prev = useCallback(() => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [isAutoPlaying, next]);

  const t = testimonials[idx];

  // Three visible cards (prev, current, next)
  const visibleIndices = [
    (idx - 1 + testimonials.length) % testimonials.length,
    idx,
    (idx + 1) % testimonials.length,
  ];

  return (
    <section className="relative px-6 py-28 lg:px-10 overflow-hidden">
      {/* Decorative background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[900px] rounded-full opacity-[0.04]"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--gold) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="mx-auto max-w-[1280px]">
        {/* Section header */}
        <div className="text-center">
          <div className="eyebrow">Client Voices</div>
          <SplitText
            as="h2"
            text="Trusted by India's leading enterprises."
            highlight="leading"
            className="mx-auto mt-5 max-w-[24ch] font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[56px]"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
            className="mx-auto mt-5 max-w-[48ch] text-[15px] leading-relaxed text-[var(--ink)]/55"
          >
            Over 35 years of serving India's top oil &amp; gas majors, industrial manufacturers
            and FMCG enterprises. Here's what they say.
          </motion.p>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
          className="mx-auto mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4"
        >
          {[
            { value: "99%", label: "Client satisfaction rate" },
            { value: "6+", label: "Avg. partner tenure (years)" },
            { value: "200+", label: "Enterprise clients served" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="font-display text-[22px] text-[var(--gold)]">{s.value}</span>
              <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--ink)]/50">{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Featured testimonial card */}
        <div
          className="mx-auto mt-16 max-w-[860px]"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] glass-card p-8 md:p-12 shadow-[0_40px_80px_-40px_rgba(11,18,32,0.12)]">
            {/* Floating quote icon */}
            <motion.div
              aria-hidden
              animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-8 top-8 text-[var(--gold)]/25"
            >
              <Quote className="h-16 w-16" />
            </motion.div>

            {/* Animated glow accent */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, transparent 60%, color-mix(in oklab, var(--gold) 8%, transparent) 100%)",
              }}
            />

            {/* Stars */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Star className="h-4 w-4 fill-[var(--gold)] text-[var(--gold)]" />
                </motion.span>
              ))}
            </div>

            {/* Highlight badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`badge-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/8 px-3 py-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                <span className="text-[11px] font-medium tracking-wide text-[var(--gold)]">
                  {t.highlight}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Quote text */}
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={idx}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.7, ease: EASE }}
                className="relative mt-7"
              >
                <p className="font-display text-[20px] leading-[1.55] text-[var(--ink)] md:text-[24px]">
                  "{t.quote}"
                </p>

                <footer className="mt-8 flex flex-wrap items-end justify-between gap-4">
                  {/* Author info */}
                  <div className="flex items-center gap-4">
                    {/* Avatar initials */}
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--gold)]/15 ring-1 ring-[var(--gold)]/25">
                      <span className="font-display text-[13px] font-semibold text-[var(--gold)]">
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <div className="font-display text-[15px] font-semibold text-[var(--gold)]">
                        {t.name}
                      </div>
                      <div className="text-[12px] text-[var(--ink)]/55">{t.role}</div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--ink)]/40">
                        <Building2 className="h-3 w-3" />
                        {t.company}
                        <span className="text-[var(--line)]">·</span>
                        <MapPin className="h-3 w-3" />
                        {t.location}
                      </div>
                    </div>
                  </div>

                  {/* Partner tenure */}
                  <div className="flex flex-col items-end">
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--ink)]/40">
                      Partner since
                    </div>
                    <div className="font-display text-[20px] text-[var(--ink)]">{t.years}</div>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {/* Progress bar */}
            <div className="mt-8 flex items-center gap-3">
              {/* Prev button */}
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] bg-white/60 text-[var(--ink)]/50 transition-all hover:border-[var(--gold)] hover:text-[var(--gold)] hover:shadow-[0_0_12px_rgba(0,0,0,0.05)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {/* Dot indicators */}
              <div className="flex flex-1 items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === idx
                        ? "w-8 bg-[var(--gold)]"
                        : "w-2 bg-[var(--ink)]/12 hover:bg-[var(--ink)]/25"
                    }`}
                  />
                ))}
              </div>

              {/* Next button */}
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] bg-white/60 text-[var(--ink)]/50 transition-all hover:border-[var(--gold)] hover:text-[var(--gold)] hover:shadow-[0_0_12px_rgba(0,0,0,0.05)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Counter */}
              <span className="ml-2 text-[11px] tabular-nums text-[var(--ink)]/35">
                {idx + 1} / {testimonials.length}
              </span>
            </div>
          </div>
        </div>

        {/* Three-card mini grid */}
        <div className="mx-auto mt-8 grid max-w-[1280px] gap-4 md:grid-cols-3">
          {visibleIndices.map((tIdx, position) => {
            const card = testimonials[tIdx];
            const isCenter = position === 1;
            return (
              <motion.div
                key={`mini-${tIdx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: position * 0.1 }}
                whileHover={{ y: -4 }}
                onHoverStart={() => setHoveredCard(tIdx)}
                onHoverEnd={() => setHoveredCard(null)}
                onClick={() => {
                  setIdx(tIdx);
                  setIsAutoPlaying(false);
                }}
                className={`cursor-pointer rounded-2xl border p-6 transition-all duration-500 ${
                  isCenter
                    ? "border-[var(--gold)]/40 bg-[var(--gold)]/5 shadow-[0_8px_32px_-12px_rgba(0,180,90,0.2)]"
                    : "border-[var(--line)] bg-white/50 hover:border-[var(--gold)]/30 hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.08)]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: card.rating }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[var(--gold)] text-[var(--gold)]" />
                    ))}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--ink)]/35">
                    {card.years}
                  </div>
                </div>
                <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-[var(--ink)]/70">
                  "{card.quote}"
                </p>
                <div className="mt-4 flex items-center gap-2.5">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--gold)]/12">
                    <span className="font-display text-[10px] font-semibold text-[var(--gold)]">
                      {card.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-[var(--ink)]">{card.name}</div>
                    <div className="text-[10px] text-[var(--ink)]/45">{card.company}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}