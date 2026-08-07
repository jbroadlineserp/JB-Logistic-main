export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -top-32 -left-32 h-[60vmax] w-[60vmax] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--gold) 28%, transparent), transparent 60%)",
          filter: "blur(80px)",
          animation: "drift 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -bottom-40 -right-32 h-[55vmax] w-[55vmax] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle at 70% 60%, color-mix(in oklab, var(--gold-soft) 30%, transparent), transparent 65%)",
          filter: "blur(100px)",
          animation: "drift 24s ease-in-out infinite reverse",
        }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}