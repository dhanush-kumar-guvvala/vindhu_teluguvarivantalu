import FloatingIcons from "./FloatingIcons";
import SpecialOffersDeck from "./SpecialOffersDeck";

/** Renders `specialOffers` from menu.json as an interactive stacked deck with swipe. */
export default function SpecialOffersSection({ specialOffers }) {
  if (!specialOffers?.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#f5f0e6] py-12 sm:py-16" aria-labelledby="special-offers-heading">
      <FloatingIcons />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex items-center gap-2">
          <span className="text-xl opacity-35" aria-hidden>
            🥞
          </span>
          <h2 id="special-offers-heading" className="font-[family-name:var(--font-display)] text-3xl text-[#3d3d3d] sm:text-4xl">
            Special Offers
          </h2>
        </div>
        <p className="mb-6 max-w-xl text-sm text-[#6b6b6b] sm:text-base">
          Drag the top card: swipe right for the next offer, swipe left for the previous. You can also use the arrows or keyboard when this area is focused.
        </p>
        <SpecialOffersDeck specialOffers={specialOffers} />
      </div>
    </section>
  );
}
