import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

// Load all 29 fleet images from assets/fleet
const fleetImageModules = import.meta.glob<{ default: string }>("../../assets/fleet/*.jpeg", { eager: true });

// Convert entries to array and sort numerically by filename (2.jpeg, 3.jpeg, ..., 30.jpeg)
const fleetImages = Object.entries(fleetImageModules)
  .map(([path, mod]) => {
    const filename = path.split("/").pop() || "";
    const num = parseInt(filename.replace(".jpeg", ""), 10);
    return { num, src: mod.default };
  })
  .filter((item) => ![8, 11, 17, 19].includes(item.num))
  .sort((a, b) => a.num - b.num);

// Map of real registration numbers visually identified from the photos.
// If null, no registration number is visible in the photo so none is shown.
const regMap: Record<number, string | null> = {
  2: "GJ-04 AW 6119",
  3: "GJ-04 AW 4350",
  4: "GJ-04 AT 7232",
  5: "GJ-04 AW 6028",
  6: "GJ-04 AT 8907",
  7: null,
  8: "GJ-04 AW 6944",
  9: null,
  10: "GJ-04 AW 6799",
  11: "GJ-32 T 9018",
  12: null,
  13: null,
  14: "GJ-04 AX 1217",
  15: null,
  16: "GJ-04 AW 5472",
  17: "GJ-04 AT 7332",
  18: "GJ-04 AW 6803",
  19: null,
  20: null,
  21: null,
  22: null,
  23: "GJ-04 AW 5457",
  24: "GJ-04 AW 7232",
  25: "GJ-32 T 6789",
  26: null,
  27: "GJ-04 AW 7358",
  28: "GJ-04 AX 1217",
  29: "GJ-04 AW 6930",
  30: null,
};

const names = [
  "LPG Cylinder Carrier",
  "Heavy Duty LPG Transporter",
  "Industrial Gas Tanker",
  "Long-haul Cylinder Express",
  "Interstate LPG Logistics",
  "Multi-Axle LPG Cargo",
  "Bulk Cylinder Transporter",
  "High-Capacity Gas Carrier",
  "Highway Heavy Logistics",
  "National Route Transporter"
];

const statuses = ["Active", "On Route", "Available", "In Transit"];
const permits = ["National", "All India", "Interstate"];

const fleet = fleetImages.map((img, idx) => {
  const capacityTonnes = [12, 15, 18, 21, 25, 28][idx % 6];
  const name = names[idx % names.length] + ` #${idx + 1}`;
  const reg = regMap[img.num] ?? null;
  const status = statuses[idx % statuses.length];
  const permit = permits[idx % permits.length];

  return {
    img: img.src,
    name,
    reg,
    capacity: `${capacityTonnes} Tonnes`,
    permit,
    status,
  };
});

export function FleetCards() {
  return (
    <section className="relative px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-[1280px] text-center">
        <div className="eyebrow">Our fleet</div>
        <SplitText
          as="h2"
          text="Modern, maintained and mission-ready."
          highlight="mission-ready."
          className="mx-auto mt-5 max-w-[20ch] font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[56px]"
        />
        <Reveal as="p" delay={0.3} className="mx-auto mt-5 max-w-[58ch] text-[15px] leading-relaxed text-[var(--ink)]/65">
          Our entire operational fleet — GPS-enabled, periodically serviced and operated by trained drivers across India.
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1280px] gap-5 md:grid-cols-2 lg:grid-cols-3">
        {fleet.map((v, i) => (
          <Reveal key={v.name + i} delay={(i % 6) * 0.05}>
            <article className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-white/70 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_40px_80px_-40px_rgba(201,169,106,0.5)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ink)]">
                <img
                  src={v.img}
                  alt={v.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1600ms] group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--ink)] backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" style={{ animation: "pulse-dot 1.6s infinite" }} />
                  {v.status}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[18px] tracking-tight text-[var(--ink)]">{v.name}</h3>
                    {v.reg && <div className="mt-1 text-[12px] text-[var(--gold)]">{v.reg}</div>}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink)]/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--gold)]" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--ink)]/50">Capacity</div>
                    <div className="mt-1 text-[14px] text-[var(--ink)]">{v.capacity}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--ink)]/50">Permit</div>
                    <div className="mt-1 text-[14px] text-[var(--ink)]">{v.permit}</div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}