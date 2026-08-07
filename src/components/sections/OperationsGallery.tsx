import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { SplitText } from "@/components/motion/SplitText";
import { EASE } from "@/lib/motion";
import loading from "@/assets/ops-loading.jpg";
import highway from "@/assets/ops-highway.jpg";
import warehouse from "@/assets/ops-warehouse.jpg";
import driver from "@/assets/ops-driver.jpg";

const tiles = [
  { src: loading, alt: "Workers loading cargo", cls: "col-span-1" },
  { src: highway, alt: "Truck on highway", cls: "col-span-1" },
  { src: warehouse, alt: "Modern warehouse interior", cls: "col-span-1 row-span-2" },
  { src: driver, alt: "Truck driver portrait", cls: "col-span-1" },
];

function Tile({ src, alt, cls, i }: { src: string; alt: string; cls: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0 }}
      animate={inView ? { clipPath: "inset(0% 0 0 0)", opacity: 1 } : {}}
      transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
      className={`group relative overflow-hidden rounded-2xl border border-[var(--line)] ${cls}`}
    >
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-110" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -translate-x-full transform-gpu transition-transform duration-[1400ms] ease-out group-hover:translate-x-[300%]"
        style={{ background: "linear-gradient(110deg, transparent, rgba(255,255,255,0.4), transparent)" }}
      />
    </motion.div>
  );
}

export function OperationsGallery() {
  return (
    <section className="relative px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-[1280px] text-center">
        <div className="eyebrow">On the ground</div>
        <SplitText
          as="h2"
          text="A look at our operations."
          highlight="operations"
          className="mx-auto mt-5 max-w-[20ch] font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[56px]"
        />
      </div>
      <div className="mx-auto mt-16 grid max-w-[1280px] auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[200px]">
        {tiles.map((t, i) => (
          <Tile key={i} {...t} i={i} />
        ))}
      </div>
    </section>
  );
}