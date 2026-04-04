import AppImage from "@/components/AppImage";

/**
 * SVG corner lotus ornament for card decoration
 */
function LotusCorner({ flip = false }) {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      style={flip ? { transform: "scale(-1, -1)" } : undefined}
    >
      {/* Outer bracket L-shape */}
      <path d="M1 1 H18 V4 H4 V18 H1 Z" fill="#d4af37" opacity="0.95" />
      {/* Inner bracket */}
      <path d="M5 5 H13 V7 H7 V13 H5 Z" fill="#d4af37" opacity="0.6" />
      {/* Corner jewel */}
      <rect x="0" y="0" width="6" height="6" fill="#d4af37" />
      <rect x="1.5" y="1.5" width="3" height="3" fill="#fffcf5" opacity="0.6" />
      <circle cx="3" cy="3" r="1" fill="#d4af37" opacity="0.8" />
      {/* Diamond dots along arms */}
      <rect x="7" y="1.5" width="2.5" height="2.5" transform="rotate(45 8.25 2.75)" fill="#d4af37" opacity="0.5" />
      <rect x="13" y="1.5" width="2.5" height="2.5" transform="rotate(45 14.25 2.75)" fill="#d4af37" opacity="0.35" />
      <rect x="1.5" y="7" width="2.5" height="2.5" transform="rotate(45 2.75 8.25)" fill="#d4af37" opacity="0.5" />
      <rect x="1.5" y="13" width="2.5" height="2.5" transform="rotate(45 2.75 14.25)" fill="#d4af37" opacity="0.35" />
      {/* Petal arcs */}
      <path d="M18 2 Q23 2 23 7" stroke="#d4af37" strokeWidth="0.8" fill="none" opacity="0.45" />
      <path d="M2 18 Q2 23 7 23" stroke="#d4af37" strokeWidth="0.8" fill="none" opacity="0.45" />
    </svg>
  );
}

/**
 * Corner ribbon badge — "Special Offer" indicator
 */
function CornerRibbonBadge({ text = "TODAY'S OFFER", number }) {
  return (
    <div
      className="absolute z-20 pointer-events-none"
      style={{ top: -2, right: -2, width: 96, height: 96, overflow: "hidden" }}
      aria-label={text}
    >
      {/* Diagonal ribbon */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: -26,
          width: 110,
          textAlign: "center",
          transform: "rotate(45deg)",
          transformOrigin: "center",
          background: "linear-gradient(135deg, #8b1538 0%, #6f102c 50%, #4a0a1a 100%)",
          color: "#f0d060",
          fontSize: "8.5px",
          fontWeight: 800,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          padding: "5px 0",
          boxShadow: "0 2px 8px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
          fontFamily: "var(--font-display, serif)",
          borderTop: "1px solid rgba(212,175,55,0.5)",
          borderBottom: "1px solid rgba(212,175,55,0.5)",
        }}
      >
        {text}
      </div>
      {/* Triangle background fill */}
      <div
        style={{
          position: "absolute",
          top: 0, right: 0,
          width: 0, height: 0,
          borderStyle: "solid",
          borderWidth: "0 96px 96px 0",
          borderColor: "transparent rgba(212,175,55,0.15) transparent transparent",
        }}
      />
    </div>
  );
}

/**
 * Card number badge bottom-left
 */
function CardNumberBadge({ number }) {
  return (
    <div
      className="absolute z-20 pointer-events-none"
      style={{ bottom: -2, left: -2, width: 72, height: 72, overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 16,
          left: -22,
          width: 90,
          textAlign: "center",
          transform: "rotate(-45deg)",
          transformOrigin: "center",
          background: "linear-gradient(135deg, #d4af37 0%, #a07d20 100%)",
          color: "#2d2d2d",
          fontSize: "9px",
          fontWeight: 800,
          letterSpacing: "0.1em",
          padding: "4px 0",
          boxShadow: "0 1px 6px rgba(0,0,0,0.25)",
        }}
      >
        #{number}
      </div>
    </div>
  );
}

/**
 * @param {"default" | "deck"} [props.variant]
 */
export default function SpecialOfferCard({ offer, styleIndex = 0, variant = "default" }) {
  const hasDiscount = offer.offerPrice < offer.regularPrice;
  const discountPct = hasDiscount
    ? Math.round(((offer.regularPrice - offer.offerPrice) / offer.regularPrice) * 100)
    : 0;

  const isDeck = variant === "deck";
  const rotations = ["-rotate-1", "rotate-1", "rotate-0"];

  return (
    <article
      className={[
        "offer-card-indian relative flex flex-col overflow-visible",
        "w-[min(100%,280px)] shrink-0",
        isDeck
          ? "cursor-grab active:cursor-grabbing"
          : `transition-transform duration-500 hover:-translate-y-3 hover:z-50 ${rotations[styleIndex % rotations.length]}`,
      ]
        .filter(Boolean)
        .join(" ")}
      style={isDeck ? undefined : { zIndex: 30 - styleIndex * 5 }}
    >
      {/* ── Corner ornaments ── */}
      <span className="absolute -top-[5px] -left-[5px] z-10 pointer-events-none">
        <LotusCorner />
      </span>
      <span className="absolute -top-[5px] -right-[5px] z-10 pointer-events-none" style={{ transform: "scaleX(-1)" }}>
        <LotusCorner />
      </span>
      <span className="absolute -bottom-[5px] -left-[5px] z-10 pointer-events-none" style={{ transform: "scaleY(-1)" }}>
        <LotusCorner />
      </span>
      <span className="absolute -bottom-[5px] -right-[5px] z-10 pointer-events-none" style={{ transform: "scale(-1)" }}>
        <LotusCorner />
      </span>

      {/* ── Corner ribbon badge ── */}
      <CornerRibbonBadge text="SPECIAL OFFER" />
      <CardNumberBadge number={offer.cardNumber} />

      {/* ── Discount % badge (top-left area) ── */}
      {hasDiscount && (
        <div
          className="absolute top-3 left-3 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(135deg, #e85d04, #c04a02)",
            color: "#fff",
            fontSize: "10px",
            fontWeight: 800,
            padding: "3px 7px",
            letterSpacing: "0.08em",
            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          -{discountPct}% OFF
        </div>
      )}

      {/* ── Image with geometric header overlay ── */}
      <div className="offer-header-pattern relative aspect-[4/3] w-full overflow-hidden">
        <AppImage
          src={offer.imageUrl}
          alt={offer.name}
          fill
          className="object-cover mix-blend-luminosity opacity-80 transition-all duration-700 hover:opacity-100 hover:mix-blend-normal"
          sizes="(max-width:768px) 85vw, 280px"
        />
        {/* Geometric overlay at bottom of image */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{
            height: "50%",
            background:
              "linear-gradient(to top, rgba(74,10,26,0.95) 0%, rgba(74,10,26,0.6) 60%, transparent 100%)",
          }}
        />
        {/* Geometric border within image */}
        <div
          className="pointer-events-none absolute"
          style={{
            inset: "8px",
            border: "1px solid rgba(212,175,55,0.35)",
          }}
        />
      </div>

      {/* ── Card body ── */}
      <div
        className="flex flex-1 flex-col gap-2 p-4 pt-3"
        style={{
          background:
            "linear-gradient(180deg, #fffcf5 0%, #fff8ed 100%)",
        }}
      >
        {/* Inner border accent */}
        <div
          className="pointer-events-none absolute inset-x-3"
          style={{ top: "calc(75% - 60px)", height: "1px", background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent)" }}
        />

        <h3
          className="font-[family-name:var(--font-display)] text-xl leading-tight"
          style={{ color: "#3d1010" }}
        >
          {offer.name}
        </h3>

        <p className="text-xs font-medium tracking-widest uppercase" style={{ color: "#8b6914" }}>
          {offer.quantity}
        </p>

        {offer.description && (
          <p className="text-sm leading-snug" style={{ color: "#4a4a4a" }}>
            {offer.description}
          </p>
        )}

        {/* Price row */}
        <div className="mt-auto flex items-baseline gap-3 pt-3">
          {/* Decorative line above price */}
          <div
            className="absolute inset-x-4 pointer-events-none"
            style={{
              bottom: "52px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)",
            }}
          />
          <span className="text-sm line-through" style={{ color: "#9a9a9a" }}>
            ₹{offer.regularPrice}
          </span>
          <span
            className="price-offer text-2xl font-black"
            style={{ fontFamily: "var(--font-display)" }}
          >
            ₹{offer.offerPrice}
          </span>
          <span
            className="ml-auto text-xs font-semibold px-2 py-0.5"
            style={{
              background: "linear-gradient(135deg, #8b1538, #6f102c)",
              color: "#f0d060",
              letterSpacing: "0.06em",
              border: "1px solid rgba(212,175,55,0.4)",
            }}
          >
            SAVE ₹{offer.regularPrice - offer.offerPrice}
          </span>
        </div>
      </div>
    </article>
  );
}
