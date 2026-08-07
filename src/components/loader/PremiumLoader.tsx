import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";

import logoImg from "@/assets/logo.jpeg";

const messages = [
  "Preparing Fleet",
  "Planning Route",
  "Checking GPS",
  "Securing Shipment",
  "Almost Ready",
];

const STORAGE_KEY = "jb_loader_shown";

export function PremiumLoader() {
  const [show, setShow] = useState(true);
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setShow(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setShow(false);
      return;
    }
    
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem(STORAGE_KEY, "1");
      document.body.style.overflow = "";
    }, 2700);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!show) return;
    const id = setInterval(() => setMsgIdx((i) => (i + 1) % messages.length), 520);
    return () => clearInterval(id);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="jb-initial-loader"
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: EASE } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[var(--ivory)]"
        >
          <div
            aria-hidden
            className="absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, color-mix(in oklab, var(--gold) 22%, transparent), transparent 60%)",
              filter: "blur(40px)",
            }}
          />
          {/* Floating particles */}
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-[var(--gold)]"
              initial={{
                x: `${(i * 73) % 100}vw`,
                y: `${(i * 41) % 100}vh`,
                opacity: 0,
              }}
              animate={{ opacity: [0, 0.6, 0], y: `+=${-20 - (i % 3) * 8}` }}
              transition={{ duration: 2.4, repeat: Infinity, delay: (i % 5) * 0.2 }}
            />
          ))}

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, filter: "blur(8px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[var(--gold)]/60 bg-black/40 p-1 shadow-2xl"
            >
              <img src={logoImg} alt="JB Roadliiness Logo" className="h-full w-full rounded-full object-cover" />
              {/* Gold light sweep */}
              <motion.span
                aria-hidden
                className="absolute inset-0 overflow-hidden rounded-full pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.span
                  className="absolute inset-y-0 -left-1/3 w-1/3"
                  style={{
                    background:
                      "linear-gradient(110deg, transparent, color-mix(in oklab, var(--gold-soft) 80%, transparent), transparent)",
                  }}
                  initial={{ x: "-100%" }}
                  animate={{ x: "320%" }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                />
              </motion.span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
              className="mt-8 font-display text-[22px] leading-tight tracking-tight text-[var(--ink)] md:text-[26px]"
            >
              Delivering reliability across every <span className="gold-shimmer italic">mile.</span>
            </motion.p>

            {/* Truck silhouette */}
            <div className="relative mt-10 h-12 w-[280px] overflow-hidden">
              <motion.svg
                viewBox="0 0 120 40"
                initial={{ x: -140 }}
                animate={{ x: 240 }}
                transition={{ duration: 2.2, ease: [0.5, 0, 0.4, 1], delay: 0.3 }}
                className="absolute top-1 h-10"
                style={{ filter: "blur(0.3px)" }}
              >
                <g fill="var(--ink)">
                  <rect x="8" y="6" width="58" height="20" rx="2" />
                  <path d="M66 12 L82 12 L88 18 L88 26 L66 26 Z" />
                  <rect x="70" y="14" width="14" height="8" fill="var(--gold-soft)" opacity="0.9" />
                </g>
                <circle cx="22" cy="30" r="4" fill="var(--ink)" />
                <circle cx="38" cy="30" r="4" fill="var(--ink)" />
                <circle cx="78" cy="30" r="4" fill="var(--ink)" />
                {/* headlight beam */}
                <ellipse cx="92" cy="20" rx="14" ry="3" fill="var(--gold-soft)" opacity="0.6" />
              </motion.svg>
              <div
                className="absolute inset-x-0 bottom-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, var(--ink)/.2, transparent)" }}
              />
            </div>

            {/* Progress bar */}
            <div className="relative mt-2 h-[3px] w-[280px] overflow-hidden rounded-full bg-[var(--ink)]/8">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  background: "linear-gradient(90deg, var(--gold-soft), var(--gold))",
                  boxShadow: "0 0 14px color-mix(in oklab, var(--gold) 70%, transparent)",
                }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.4, ease: [0.3, 0, 0.2, 1] }}
              />
            </div>

            <div className="mt-5 h-5 text-[11px] uppercase tracking-[0.28em] text-[var(--ink)]/55">
              <AnimatePresence mode="wait">
                <motion.span
                  key={msgIdx}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  {messages[msgIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}