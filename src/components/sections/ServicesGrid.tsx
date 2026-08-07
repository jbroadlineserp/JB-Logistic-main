import { ArrowRight, Box, Building2, Container, Factory, Gauge, Globe2, Handshake, Truck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { SplitText } from "@/components/motion/SplitText";

const services = [
  { icon: Container, title: "LPG Cylinder Transportation", body: "Specialised fleet for safe LPG cylinder movement between bottling plants and distributors." },
  { icon: Factory, title: "Industrial Logistics", body: "End-to-end industrial cargo handling for plants, refineries and manufacturers." },
  { icon: Truck, title: "Fleet Transportation", body: "Dedicated and shared fleet solutions tailored to your operational rhythm." },
  { icon: Globe2, title: "Long Distance Transport", body: "Nationwide trunk-route operations with relay drivers and live tracking." },
  { icon: Box, title: "Dedicated Contracts", body: "Long-term contract fleets exclusively assigned to your distribution network." },
  { icon: Building2, title: "Warehouse to Distributor", body: "Last-mile distributor delivery with documented chain-of-custody at every stop." },
  { icon: Gauge, title: "Bulk Logistics Solutions", body: "Scalable bulk freight with planning, dispatch and reporting under one roof." },
  { icon: Handshake, title: "Enterprise Partnerships", body: "Custom SLAs, on-site coordinators and quarterly performance reviews." },
];

export function ServicesGrid() {
  return (
    <section className="relative px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-[1280px] text-center">
        <div className="eyebrow">What we move</div>
        <SplitText
          as="h2"
          text="Services engineered for industrial India."
          highlight="industrial"
          className="mx-auto mt-5 max-w-[18ch] font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[56px]"
        />
        <Reveal as="p" delay={0.3} className="mx-auto mt-5 max-w-[58ch] text-[15px] leading-relaxed text-[var(--ink)]/65">
          From a single cylinder to a thousand pallets — every shipment is treated with the same discipline.
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1280px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 4) * 0.08}>
            <TiltCard intensity={6} className="group">
              <div className="relative h-full overflow-hidden rounded-2xl border border-[var(--line)] bg-white/70 p-6 transition-all duration-500 hover:border-[var(--gold)] hover:shadow-[0_30px_60px_-30px_rgba(201,169,106,0.4)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, color-mix(in oklab, var(--gold) 18%, transparent), transparent 70%)",
                  }}
                />
                <div className="relative">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--ink)]/5 text-[var(--ink)] transition-all duration-500 group-hover:rotate-[8deg] group-hover:bg-[var(--gold)]/15 group-hover:text-[var(--gold)]">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-8 font-display text-[17px] leading-snug tracking-tight text-[var(--ink)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink)]/65">{s.body}</p>
                  <div className="mt-6 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--gold)]">
                    Learn more
                    <ArrowRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}