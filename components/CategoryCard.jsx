import AppImage from "@/components/AppImage";

/**
 * Reusable lotus corner SVG for card corners
 */
function LotusCorner({ flip = false }) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      style={flip ? { transform: "scale(-1, -1)" } : undefined}
    >
      <path d="M1 1 H18 V4 H4 V18 H1 Z" fill="#d4af37" opacity="0.9" />
      <path d="M5 5 H13 V7 H7 V13 H5 Z" fill="#d4af37" opacity="0.55" />
      <rect x="0" y="0" width="6" height="6" fill="#d4af37" />
      <rect x="1.5" y="1.5" width="3" height="3" fill="#fffcf5" opacity="0.55" />
      <circle cx="3" cy="3" r="1" fill="#d4af37" opacity="0.8" />
      <rect x="7" y="1.5" width="2.5" height="2.5" transform="rotate(45 8.25 2.75)" fill="#d4af37" opacity="0.45" />
      <rect x="13" y="1.5" width="2.5" height="2.5" transform="rotate(45 14.25 2.75)" fill="#d4af37" opacity="0.3" />
      <rect x="1.5" y="7" width="2.5" height="2.5" transform="rotate(45 2.75 8.25)" fill="#d4af37" opacity="0.45" />
      <rect x="1.5" y="13" width="2.5" height="2.5" transform="rotate(45 2.75 14.25)" fill="#d4af37" opacity="0.3" />
      <path d="M18 2 Q23 2 23 7" stroke="#d4af37" strokeWidth="0.8" fill="none" opacity="0.4" />
      <path d="M2 18 Q2 23 7 23" stroke="#d4af37" strokeWidth="0.8" fill="none" opacity="0.4" />
    </svg>
  );
}

/**
 * Geometric decorative SVG band for card header top
 */
function GeometricBand() {
  return (
    <svg
      width="100%"
      height="8"
      viewBox="0 0 280 8"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Repeating diamond band */}
      {Array.from({ length: 28 }).map((_, i) => (
        <polygon
          key={i}
          points={`${i * 10},4 ${i * 10 + 5},0 ${i * 10 + 10},4 ${i * 10 + 5},8`}
          fill={i % 2 === 0 ? "#d4af37" : "#8b1538"}
          opacity={i % 2 === 0 ? 0.8 : 0.6}
        />
      ))}
    </svg>
  );
}

/**
 * Horizontal separator with geometric motif
 */
function GeometricSeparator() {
  return (
    <div className="relative flex items-center my-1" aria-hidden>
      <div
        className="flex-1"
        style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.5))" }}
      />
      <svg width="14" height="14" viewBox="0 0 14 14" className="mx-1 shrink-0">
        <rect x="3" y="3" width="8" height="8" transform="rotate(45 7 7)" fill="#d4af37" opacity="0.6" />
        <rect x="5" y="5" width="4" height="4" transform="rotate(45 7 7)" fill="#8b1538" opacity="0.5" />
      </svg>
      <div
        className="flex-1"
        style={{ height: "1px", background: "linear-gradient(90deg, rgba(212,175,55,0.5), transparent)" }}
      />
    </div>
  );
}

function MenuItemRow({ item }) {
  const hasDiscount = item.todayPrice != null && item.todayPrice !== item.normalPrice;

  return (
    <li className="group flex flex-wrap items-baseline justify-between gap-2 py-2.5 last:border-0"
      style={{ borderBottom: "1px solid rgba(212,175,55,0.18)" }}>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-snug" style={{ color: "#2d2d2d" }}>
          {item.name}
        </p>
        <p className="text-xs mt-0.5" style={{ color: "#7a6a4a" }}>
          {item.quantity}
        </p>
      </div>
      <div className="flex shrink-0 items-baseline gap-2 text-right">
        {hasDiscount ? (
          <>
            <span className="text-xs line-through" style={{ color: "#9a9a9a" }}>
              ₹{item.normalPrice}
            </span>
            <span
              className="text-base font-bold"
              style={{ color: "#8b1538" }}
            >
              ₹{item.todayPrice}
            </span>
            {/* Small "today" tag */}
            <span
              className="text-[9px] font-bold px-1 py-0.5 leading-none"
              style={{
                background: "linear-gradient(135deg, #8b1538, #6f102c)",
                color: "#f0d060",
                letterSpacing: "0.05em",
              }}
            >
              TODAY
            </span>
          </>
        ) : (
          <span className="text-base font-semibold" style={{ color: "#2d2d2d" }}>
            ₹{item.normalPrice}
          </span>
        )}
      </div>
    </li>
  );
}

/**
 * Menu category card with full Indian traditional border design.
 * Matches the SpecialOfferCard aesthetic with lotus corners and geometric patterns.
 */
export default function CategoryCard({ category }) {
  const headerImage = category.items?.[0]?.imageUrl;

  return (
    <article
      className="menu-card-indian relative flex flex-col h-full overflow-visible"
      style={{
        minWidth: "min(100%, 320px)",
        maxWidth: "320px",
      }}
    >
      {/* ── Lotus corner ornaments (same as offer card) ── */}
      <span className="absolute -top-[4px] -left-[4px] z-10 pointer-events-none">
        <LotusCorner />
      </span>
      <span className="absolute -top-[4px] -right-[4px] z-10 pointer-events-none" style={{ transform: "scaleX(-1)" }}>
        <LotusCorner />
      </span>
      <span className="absolute -bottom-[4px] -left-[4px] z-10 pointer-events-none" style={{ transform: "scaleY(-1)" }}>
        <LotusCorner />
      </span>
      <span className="absolute -bottom-[4px] -right-[4px] z-10 pointer-events-none" style={{ transform: "scale(-1)" }}>
        <LotusCorner />
      </span>

      {/* ── Card header with image backdrop ── */}
      <div
        className="ghost-header relative overflow-hidden"
        style={{
          minHeight: "110px",
          background: "linear-gradient(135deg, #3d1010 0%, #5c0a1a 50%, #3d1010 100%)",
        }}
      >
        {/* Geometric diamond pattern overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(212,175,55,0.12) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(212,175,55,0.12) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(212,175,55,0.12) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(212,175,55,0.12) 75%)
            `,
            backgroundSize: "10px 10px",
            backgroundPosition: "0 0, 0 5px, 5px -5px, -5px 0",
          }}
        />

        {/* Background image */}
        {headerImage && (
          <div className="pointer-events-none absolute inset-0">
            <AppImage
              src={headerImage}
              alt=""
              fill
              className="object-cover"
              style={{ opacity: 0.18, mixBlendMode: "luminosity" }}
              sizes="340px"
            />
          </div>
        )}

        {/* Geometric band at top */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none">
          <GeometricBand />
        </div>

        {/* Category name area */}
        <div className="relative z-10 px-4 py-5 pb-4">
          {/* Inner border */}
          <div
            className="pointer-events-none absolute"
            style={{
              inset: "8px",
              border: "1px solid rgba(212,175,55,0.35)",
            }}
          />
          <p
            className="font-[family-name:var(--font-display)] text-2xl leading-tight"
            style={{ color: "#f0d060" }}
          >
            {category.categoryName}
          </p>
          {category.subCategory && (
            <p
              className="mt-1 text-xs uppercase tracking-[0.2em]"
              style={{ color: "rgba(212,175,55,0.7)" }}
            >
              {category.subCategory}
            </p>
          )}
        </div>

        {/* Geometric band at bottom */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <GeometricBand />
        </div>
      </div>

      {/* ── Items list ── */}
      <div
        className="kolam-pattern flex-1 overflow-y-auto"
        style={{
          maxHeight: "min(60vh, 420px)",
          background: "linear-gradient(180deg, #fffcf5 0%, #fff8ed 100%)",
        }}
      >
        {/* Inner inset border */}
        <div
          className="pointer-events-none absolute inset-x-3 inset-y-0"
          style={{ borderLeft: "1px solid rgba(212,175,55,0.15)", borderRight: "1px solid rgba(212,175,55,0.15)" }}
        />

        <ul className="px-3 py-2">
          {category.items?.map((item, idx) => (
            <MenuItemRow key={item.id} item={item} />
          ))}
        </ul>

        {/* Bottom fade */}
        <div
          className="pointer-events-none sticky bottom-0 left-0 right-0 h-6"
          style={{ background: "linear-gradient(to top, #fff8ed, transparent)" }}
        />
      </div>
    </article>
  );
}
