import AppImage from "@/components/AppImage";

/**
 * Full-bleed hero: image only (no overlay text). Image URL from menu.json `site.heroImageUrl`
 * (local path or any public https URL).
 */
export default function Hero({ heroImageUrl, restaurantName }) {
  return (
    <section className="relative w-full overflow-hidden" aria-label="Welcome">
      <div className="relative aspect-[16/9] min-h-[200px] w-full sm:aspect-[21/9] sm:min-h-[280px] md:min-h-[360px]">
        <AppImage
          src={heroImageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Decorative frame only — no text per design */}
        <div
          className="pointer-events-none absolute inset-3 border-2 border-[#d4af37]/50 sm:inset-4 md:inset-6"
          aria-hidden
        />
      </div>
      <span className="sr-only">{restaurantName}</span>
    </section>
  );
}
