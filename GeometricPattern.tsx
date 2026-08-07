export default function GeometricPattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <svg
        className="animate-slow-spin opacity-[0.16] md:opacity-20"
        width="720"
        height="720"
        viewBox="0 0 720 720"
        fill="none"
      >
        <g stroke="#0F2740" strokeWidth="1.1">
          {Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x="180"
              y="180"
              width="360"
              height="360"
              transform={`rotate(${i * 22.5} 360 360)`}
            />
          ))}
          <circle cx="360" cy="360" r="255" />
          <circle cx="360" cy="360" r="180" />
        </g>
      </svg>
    </div>
  );
}
