import AppImage from "@/components/AppImage";

/**
 * @param {"default" | "deck"} [props.variant] — deck disables hover tilt (used in swipe stack).
 */
export default function SpecialOfferCard({ offer, styleIndex = 0, variant = "default" }) {
  const rotations = ["-rotate-1", "rotate-1", "-rotate-0"];
  const z = 30 - styleIndex * 5;
  const isDeck = variant === "deck";

  return (
    <article
      className={
        isDeck
          ? "offer-deck-card rsvp-card relative flex w-[min(100%,280px)] shrink-0 cursor-grab flex-col overflow-hidden active:cursor-grabbing"
          : `offer-deck-card rsvp-card relative flex w-[min(100%,280px)] shrink-0 flex-col overflow-hidden transition-transform duration-300 hover:z-50 hover:scale-[1.03] hover:-translate-y-2 hover:shadow-xl ${rotations[styleIndex % rotations.length]}`
      }
      style={isDeck ? undefined : { zIndex: z }}
    >
      <div className="absolute right-2 top-2 z-10 rounded-full bg-[#d4af37] px-2.5 py-1 text-xs font-bold text-[#2d2d2d] shadow">
        #{offer.cardNumber}
      </div>
      <div className="relative aspect-[4/3] w-full bg-[#ebe4d6]">
        <AppImage
          src={offer.imageUrl}
          alt={offer.name}
          fill
          className="object-cover"
          sizes="(max-width:768px) 85vw, 280px"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-[family-name:var(--font-display)] text-xl text-[#2d2d2d]">{offer.name}</h3>
        <p className="text-sm text-[#5c5c5c]">{offer.quantity}</p>
        {offer.description ? <p className="text-sm leading-snug text-[#4a4a4a]">{offer.description}</p> : null}
        <div className="mt-auto flex items-baseline gap-3 pt-2">
          <span className="text-sm text-[#8a8a8a] line-through">₹{offer.regularPrice}</span>
          <span className="text-xl font-bold text-[#e85d04]">₹{offer.offerPrice}</span>
        </div>
      </div>
    </article>
  );
}
