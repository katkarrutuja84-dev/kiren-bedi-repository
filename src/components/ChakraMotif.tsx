interface ChakraMotifProps {
  className?: string;
}

export function ChakraMotif({ className = 'w-10 h-10 text-[#C5A059]' }: ChakraMotifProps) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="50" cy="50" r="39" stroke="currentColor" strokeWidth="0.6" opacity="0.65" />
      <circle cx="50" cy="50" r="8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="2.5" fill="currentColor" />
      {spokes.map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="11"
          x2="50"
          y2="42"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </svg>
  );
}

export function TricolorDivider({ className = 'w-20 h-[2px]' }: { className?: string }) {
  return <div aria-hidden="true" className={`tricolor-rule ${className}`} />;
}
