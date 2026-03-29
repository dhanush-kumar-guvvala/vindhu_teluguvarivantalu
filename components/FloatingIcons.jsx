/** Faint South Indian–themed background decorations (low opacity). */
export default function FloatingIcons({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <span className="floating-icon left-[4%] top-[12%] text-4xl opacity-[0.07] sm:text-5xl">
        🥞
      </span>
      <span className="floating-icon right-[8%] top-[22%] text-3xl opacity-[0.06] sm:text-4xl">
        ☕
      </span>
      <span className="floating-icon bottom-[18%] left-[12%] text-3xl opacity-[0.06]">
        🍛
      </span>
      <span className="floating-icon bottom-[24%] right-[15%] text-4xl opacity-[0.05]">
        🍃
      </span>
      <span className="floating-icon left-1/2 top-[40%] text-2xl opacity-[0.05]">
        🫖
      </span>
    </div>
  );
}
