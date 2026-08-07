import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";

export function RouteProgressBar() {
  const isLoading = useRouterState({ select: (s) => s.isLoading || s.isTransitioning });
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="bar"
          initial={{ width: "0%", opacity: 0.9 }}
          animate={{ width: "85%", opacity: 1, transition: { duration: 1.4, ease: "easeOut" } }}
          exit={{ width: "100%", opacity: 0, transition: { duration: 0.3 } }}
          className="fixed inset-x-0 top-0 z-[70] h-[2px]"
          style={{
            background: "linear-gradient(90deg, transparent, var(--gold-soft), var(--gold), var(--gold-soft), transparent)",
            boxShadow: "0 0 12px color-mix(in oklab, var(--gold) 70%, transparent)",
          }}
        />
      )}
    </AnimatePresence>
  );
}