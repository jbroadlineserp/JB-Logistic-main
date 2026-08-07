import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<HTMLMotionProps<"button">, "ref" | "children"> & {
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { children, className, variant = "primary", ...rest },
  ref,
) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
    x.set(dx);
    y.set(dy);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors",
        variant === "primary" &&
          "bg-[var(--ink)] text-[var(--ivory)] hover:bg-[color:color-mix(in_oklab,var(--ink)_92%,var(--gold))]",
        variant === "ghost" &&
          "border border-[var(--line)] bg-white/60 text-[var(--ink)] backdrop-blur hover:border-[var(--gold)]",
        className,
      )}
      {...rest}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ boxShadow: "0 10px 40px -10px color-mix(in oklab, var(--gold) 60%, transparent)" }} />
    </motion.button>
  );
});