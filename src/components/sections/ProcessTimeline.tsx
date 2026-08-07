import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";

interface Step {
  n: string;
  t: string;
  detailTitle: string;
  detailDesc: string;
}

const steps: Step[] = [
  { 
    n: "01", 
    t: "Booking",
    detailTitle: "Instant Order Placement & Verification",
    detailDesc: "Customers place bookings via our digital portal. The system instantly verifies details, logs destination coordinates, and generates a digital consignment note."
  },
  { 
    n: "02", 
    t: "Planning",
    detailTitle: "Route Optimization & Risk Analysis",
    detailDesc: "Advanced routing algorithms assess road conditions, weather, and safety zones. Our operations desk assigns the safest, most fuel-efficient transit path."
  },
  { 
    n: "03", 
    t: "Vehicle Assignment",
    detailTitle: "Smart Fleet & Driver Allocation",
    detailDesc: "We match shipments with the optimal carrier type (e.g. PESO certified tankers for LPG). The system verifies driver credentials and schedules health checks."
  },
  { 
    n: "04", 
    t: "Dispatch",
    detailTitle: "Pre-Transit Checklist & Gate Out",
    detailDesc: "Vehicles undergo a rigorous 42-point safety check (tyre pressure, engine diagnostics, locks). Digital seals are verified, and the shipment is cleared for gate-out."
  },
  { 
    n: "05", 
    t: "Safe Transportation",
    detailTitle: "24/7 GPS Tracking & Geo-fencing",
    detailDesc: "High-precision telemetry transmits location, speed, and engine status every 10 seconds. Alerts trigger instantly if the vehicle deviates from the geofenced corridor."
  },
  { 
    n: "06", 
    t: "Successful Delivery",
    detailTitle: "Digital POD & Consignee Handover",
    detailDesc: "At delivery, consignees provide a digital signature or OTP. Proof of Delivery (POD) is instantly generated and shared via email/API."
  },
];

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  // Track scroll of the container
  const { scrollYProgress } = useScroll({ 
    target: ref, 
    offset: ["start 65%", "end 35%"] 
  });
  
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const totalSteps = steps.length;
    // Map scroll progress (0 to 1) to active index (0 to 5)
    const index = Math.min(Math.floor(latest * totalSteps), totalSteps - 1);
    const clampedIndex = Math.max(0, index);
    
    // Only dispatch React state update if the index actually changes
    setActiveIndex((prev) => {
      if (prev !== clampedIndex) {
        return clampedIndex;
      }
      return prev;
    });
  });

  return (
    <section className="relative px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-[1280px] text-center">
        <div className="eyebrow">Our process</div>
        <SplitText
          as="h2"
          text="Six steps. One seamless journey."
          highlight="seamless"
          className="mx-auto mt-5 max-w-[20ch] font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[56px]"
        />
        <p className="mx-auto mt-6 max-w-[50ch] text-[15.5px] leading-relaxed text-[var(--ink)]/65 md:text-[17.5px]">
          We combine advanced telemetry, optimized routing algorithms, and rigorous safety protocols to ensure trust on every mile. Here is a step-by-step breakdown of how we manage each shipment from initial booking to successful destination handover.
        </p>
      </div>

      <div ref={ref} className="relative mx-auto mt-20 max-w-[800px] px-4">
        {/* vertical base line */}
        <div className="absolute left-[44px] top-7 bottom-7 w-[2px] bg-[var(--ink)]/10" />
        {/* vertical progress line */}
        <motion.div
          style={{ scaleY: lineScale, transformOrigin: "top" }}
          className="absolute left-[44px] top-7 bottom-7 w-[2px] bg-gradient-to-b from-[var(--gold)] to-[var(--gold-soft)]"
        />

        <ol className="flex flex-col gap-8 relative z-10">
          {steps.map((s, i) => {
            const isActive = i === activeIndex;
            const isCompleted = i <= activeIndex;
            const isHovered = i === hoveredIndex;
            const isHighlighted = isHovered || (hoveredIndex === null && isActive);

            return (
              <Reveal key={s.n} delay={i * 0.05} className="flex items-start text-left">
                <div
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setHoveredIndex(hoveredIndex === i ? null : i)}
                  className="flex items-start w-full relative group cursor-pointer"
                >
                  {/* Step Circle */}
                  <div className="flex-shrink-0 relative mt-1">
                    <motion.div
                      animate={{
                        scale: isHighlighted ? 1.15 : 1,
                        boxShadow: isHighlighted 
                          ? "0 0 25px 8px rgba(201,169,106,0.4)" 
                          : "0 0 0 0 rgba(201,169,106,0)",
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`grid h-14 w-14 place-items-center rounded-full border transition-colors duration-300 backdrop-blur ${
                        isHighlighted
                          ? "bg-[var(--gold)] border-[var(--gold)] text-white font-bold"
                          : isCompleted
                          ? "bg-[var(--gold)]/10 border-[var(--gold)] text-[var(--gold)]"
                          : "bg-white/80 border-[var(--line)] text-[var(--ink)]/40"
                      }`}
                    >
                      <span className="font-display text-[15px] font-bold">{s.n}</span>
                    </motion.div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 ml-6">
                    <div className={`text-[10px] font-bold uppercase tracking-[0.22em] transition-colors duration-300 ${
                      isHighlighted ? "text-[var(--gold)]" : "text-[var(--ink)]/45"
                    }`}>
                      Stage {i + 1}
                    </div>
                    <h3 className={`font-display text-xl font-bold transition-colors duration-300 mt-1 ${
                      isHighlighted ? "text-[var(--gold)]" : "text-[var(--ink)]"
                    }`}>
                      {s.t}
                    </h3>
                    
                    {/* Description Card (reserved space) */}
                    <div className="mt-3 relative h-[100px] md:h-[80px]">
                      <div 
                        className={`absolute inset-0 transition-all duration-500 transform ${
                          isHighlighted 
                            ? "opacity-100 translate-y-0 scale-100" 
                            : "opacity-0 translate-y-2 scale-95 pointer-events-none"
                        }`}
                      >
                        <div className="glass-card rounded-2xl p-4 border border-[var(--gold)]/15 shadow-[0_8px_30px_rgba(201,169,106,0.06)] h-full">
                          <h4 className="font-display text-[13.5px] font-bold text-[var(--ink)] leading-snug">
                            {s.detailTitle}
                          </h4>
                          <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--ink)]/70">
                            {s.detailDesc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}