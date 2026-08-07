import { Activity, Award, Clock, FileCheck2, Globe, Headphones, Lightbulb, Radar, ShieldCheck, Truck, Users } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

const tiles = [
  { icon: Truck, label: "Reliable Fleet" },
  { icon: Activity, label: "GPS Operations" },
  { icon: Users, label: "Experienced Drivers" },
  { icon: Clock, label: "Timely Delivery" },
  { icon: Headphones, label: "24×7 Support" },
  { icon: Globe, label: "Nationwide Coverage" },
  { icon: ShieldCheck, label: "Safety First" },
  { icon: Lightbulb, label: "Pro. Management" },
  { icon: FileCheck2, label: "Compliance" },
  { icon: Radar, label: "Real-time Ops" },
];

export function WhyUsGrid() {
  const row1 = tiles.slice(0, 5);
  const row2 = tiles.slice(5, 10);

  // Repeat items to ensure seamless marquee loops
  const row1Items = [...row1, ...row1, ...row1, ...row1];
  const row2Items = [...row2, ...row2, ...row2, ...row2];

  return (
    <section className="relative px-6 py-28 lg:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1280px] text-center">
        <div className="eyebrow">Why choose us</div>
        <SplitText
          as="h2"
          text="Built for trust. Tuned for scale."
          highlight="scale."
          className="mx-auto mt-5 max-w-[18ch] font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[56px]"
        />
      </div>

      <div className="mx-auto mt-14 flex flex-col gap-6 max-w-[1400px]">
        {/* Row 1: Left-moving scrolling ticker */}
        <Reveal delay={0.1}>
          <div className="relative w-full overflow-hidden mask-fade py-2">
            <div 
              className="flex gap-4 animate-marquee hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing"
              style={{ "--marquee-duration": "30s" } as React.CSSProperties}
            >
              {row1Items.map((t, i) => (
                <div 
                  key={i} 
                  className="group flex w-[220px] md:w-[260px] shrink-0 flex-col items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/65 px-4 py-7 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_20px_40px_-20px_rgba(201,169,106,0.45)]"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-[var(--ink)]/5 text-[var(--ink)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--gold)]/15 group-hover:text-[var(--gold)]">
                    <t.icon className="h-4 w-4" />
                  </div>
                  <div className="text-[12.5px] font-medium text-[var(--ink)]/75">{t.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Row 2: Right-moving scrolling ticker */}
        <Reveal delay={0.2}>
          <div className="relative w-full overflow-hidden mask-fade py-2">
            <div 
              className="flex gap-4 animate-marquee-reverse hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing"
              style={{ "--marquee-duration": "30s" } as React.CSSProperties}
            >
              {row2Items.map((t, i) => (
                <div 
                  key={i} 
                  className="group flex w-[220px] md:w-[260px] shrink-0 flex-col items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/65 px-4 py-7 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_20px_40px_-20px_rgba(201,169,106,0.45)]"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-[var(--ink)]/5 text-[var(--ink)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--gold)]/15 group-hover:text-[var(--gold)]">
                    <t.icon className="h-4 w-4" />
                  </div>
                  <div className="text-[12.5px] font-medium text-[var(--ink)]/75">{t.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}