const PALETTE_VARIANTS = {
  default: [
    "bg-blue-800 dark:bg-blue-100",
    "bg-blue-600 dark:bg-blue-300",
    "bg-blue-500",
  ],
  contact: ["bg-blue-50", "bg-blue-300", "bg-blue-400"],
};

export default function PaletteDots({ variant = "default", className = "" }) {
  const swatches = PALETTE_VARIANTS[variant] ?? PALETTE_VARIANTS.default;

  return (
    <div
      role="img"
      aria-label="Palet warna petrol, teal, dan aqua"
      className={`flex items-center gap-2 ${className}`}
    >
      {swatches.map((color) => (
        <span
          key={color}
          aria-hidden="true"
          className={`h-3 w-3 rounded-full ${color}`}
        />
      ))}
    </div>
  );
}
