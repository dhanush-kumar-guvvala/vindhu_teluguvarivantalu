/**
 * Traditional Indian corner ornament SVG.
 * Used on all card components for authentic decorative corners.
 */
export default function CornerOrnament({ color = "#d4af37", size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Main corner bracket */}
      <path
        d="M2 2 L14 2 L14 4 L4 4 L4 14 L2 14 Z"
        fill={color}
        opacity="0.9"
      />
      {/* Inner stepped bracket */}
      <path
        d="M5 5 L11 5 L11 7 L7 7 L7 11 L5 11 Z"
        fill={color}
        opacity="0.6"
      />
      {/* Diamond jewel at corner */}
      <rect x="0" y="0" width="5" height="5" fill={color} opacity="0.8" />
      <rect x="1" y="1" width="3" height="3" fill="#fffcf5" opacity="0.5" />
      {/* Petal motif arcs */}
      <path
        d="M14 2 Q18 2 18 6 Q18 2 22 2"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M2 14 Q2 18 6 18 Q2 18 2 22"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      {/* Floral dot cluster */}
      <circle cx="18" cy="2" r="1.5" fill={color} opacity="0.4" />
      <circle cx="2" cy="18" r="1.5" fill={color} opacity="0.4" />
      <circle cx="9" cy="9" r="1" fill={color} opacity="0.3" />
    </svg>
  );
}
