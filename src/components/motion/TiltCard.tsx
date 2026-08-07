import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  intensity?: number;
};

export function TiltCard({ children, className, intensity = 8 }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 20 });
  const sy = useSpring(y, { stiffness: 180, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [intensity, -intensity]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-intensity, intensity]);
  const lightX = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]);
  const lightY = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn("relative will-change-transform", className)}
    >
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 hover:opacity-100 group-hover:opacity-100"
        style={{
          background: useTransform(
            [lightX, lightY] as never,
            ([lx, ly]: string[]) =>
              `radial-gradient(220px circle at ${lx} ${ly}, color-mix(in oklab, var(--gold) 28%, transparent), transparent 70%)`,
          ),
        }}
      />
    </motion.div>
  );
}