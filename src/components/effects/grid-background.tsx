export function GridBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(oklch(0.71 0.18 195) 1px, transparent 1px),
          linear-gradient(90deg, oklch(0.71 0.18 195) 1px, transparent 1px)
        `,
        backgroundSize: "64px 64px",
      }}
    />
  );
}
