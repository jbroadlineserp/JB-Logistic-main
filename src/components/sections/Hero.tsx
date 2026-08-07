import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ArrowUpRight, MapPin, ShieldCheck, Truck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { CountUp } from "@/components/motion/CountUp";
import { EASE } from "@/lib/motion";
import heroTruck from "@/assets/12.jpeg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 80, damping: 18 });
  const sy = useSpring(y, { stiffness: 80, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [3, -3]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-2, 2]);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, 80]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} className="relative px-6 pt-32 pb-20 lg:px-10 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 bg-white/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--ink)]/75 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" style={{ animation: "pulse-dot 2s infinite" }} />
            India · LPG Cylinder Transportation
          </motion.div>

          <SplitText
            as="h1"
            text="Delivering reliability across every mile."
            highlight="mile."
            className="mt-6 font-display text-[44px] leading-[1.02] tracking-tight text-[var(--ink)] md:text-[64px] lg:text-[76px]"
            stagger={0.05}
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            className="mt-7 max-w-[36ch] text-[15px] leading-relaxed text-[var(--ink)]/65"
          >
            Safe, efficient and meticulously managed LPG cylinder transportation and
            industrial logistics across India — operated by a professional fleet and
            seasoned drivers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link to="/fleet">
              <MagneticButton>
                Our fleet
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </Link>
            <Link to="/contact">
              <MagneticButton variant="ghost">Contact us</MagneticButton>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.25 }}
            className="mt-14 grid grid-cols-3 gap-6 border-t border-[var(--line)] pt-8"
          >
            {[
              { label: "Years on road", value: <CountUp to={35} suffix="+" /> },
              { label: "Fleet vehicles", value: <CountUp to={52} suffix="+" /> },
              { label: "On-time delivery", value: <CountUp to={98.4} decimals={1} suffix="%" /> },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-display text-2xl text-[var(--ink)] md:text-3xl">{s.value}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[var(--ink)]/55">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          style={{ y: parallaxY }}
          className="relative lg:col-span-6"
          onMouseMove={handleMove}
          onMouseLeave={() => {
            x.set(0);
            y.set(0);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
            style={{ rotateX, rotateY, transformPerspective: 1400 }}
            className="relative aspect-[5/4] overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--ink)] shadow-[0_40px_80px_-30px_rgba(11,18,32,0.35)]"
          >
            <img
              src={heroTruck}
              alt="LPG Logistics Truck Fleet Vehicle"
              width={1200}
              height={980}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            {/* Floating safety card */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.2 }}
              className="absolute left-5 top-5 flex items-center gap-3 rounded-2xl border border-white/30 bg-white/85 px-4 py-3 backdrop-blur-md"
            >
              <ShieldCheck className="h-5 w-5 text-[var(--gold)]" />
              <div>
                <div className="text-[9px] uppercase tracking-[0.22em] text-[var(--ink)]/55">Safety rating</div>
                <div className="font-display text-sm text-[var(--ink)]">A+ Compliant</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Subtle floating shadow */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="absolute inset-x-10 -bottom-6 h-10 rounded-full"
            style={{
              background: "radial-gradient(ellipse, rgba(11,18,32,0.25), transparent 70%)",
              filter: "blur(20px)",
            }}
          />
        </motion.div>
      </div>

      {/* Stats band */}
      <div className="mx-auto mt-24 max-w-[1280px]">
        <div className="relative grid grid-cols-2 gap-y-10 rounded-3xl border border-[var(--line)] bg-white/55 px-8 py-10 backdrop-blur md:grid-cols-5 md:divide-x md:divide-[var(--line)]">
          {[
            { label: "Years experience", value: <CountUp to={35} suffix="+" /> },
            { label: "Fleet size", value: <CountUp to={52} suffix="+" /> },
            { label: "Cities covered", value: <CountUp to={84} suffix="+" /> },
            { label: "Deliveries", value: <CountUp to={5000000} suffix="+" /> },
            { label: "Client satisfaction", value: <CountUp to={99} suffix="%" /> },
          ].map((s, i) => (
            <div key={i} className="px-4 text-center md:px-6">
              <div className="font-display text-3xl tracking-tight text-[var(--ink)] md:text-4xl">{s.value}</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[var(--ink)]/55">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Teaser strip */}
      <div className="mx-auto mt-24 grid max-w-[1280px] gap-4 md:grid-cols-3">
        {[
          { to: "/services", title: "Services engineered for industrial India", icon: Truck },
          { to: "/fleet", title: "Modern, maintained and mission-ready", icon: ShieldCheck },
          { to: "/process", title: "Six steps. One seamless journey", icon: MapPin },
        ].map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
          >
            <Link
              to={t.to}
              preload="intent"
              className="group flex h-full items-center justify-between gap-6 rounded-2xl border border-[var(--line)] bg-white/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_24px_50px_-30px_rgba(201,169,106,0.5)]"
            >
              <div className="flex items-center gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--ink)]/5 text-[var(--gold)] transition-colors group-hover:bg-[var(--gold)]/15">
                  <t.icon className="h-4 w-4" />
                </div>
                <div className="font-display text-[15px] leading-snug text-[var(--ink)]">{t.title}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--ink)]/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--gold)]" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}