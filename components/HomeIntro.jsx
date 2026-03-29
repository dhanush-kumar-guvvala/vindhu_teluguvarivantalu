import Link from "next/link";
import OrderButtons from "./OrderButtons";
import FloatingIcons from "./FloatingIcons";

/**
 * Name, tagline, and CTAs — moved below the image-only hero per design.
 * All strings from menu.json `site`.
 */
export default function HomeIntro({ site }) {
  return (
    <section className="relative border-b border-[#d4af37]/30 bg-[#f5f0e6] py-10 sm:py-14" aria-labelledby="home-intro-heading">
      <FloatingIcons />
      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-[#6b5344]">Welcome</p>
        <h1 id="home-intro-heading" className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[#5c0a1a] sm:text-5xl md:text-6xl">
          {site.restaurantName}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-[#4a4a4a] sm:text-xl">{site.tagline}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href="/menu"
            className="rsvp-btn border-[#8b1538] bg-[#8b1538] text-center text-[#faf8f3] hover:bg-[#6f102c]"
          >
            View Menu
          </Link>
          <OrderButtons zomatoOrderUrl={site.zomatoOrderUrl} swiggyOrderUrl={site.swiggyOrderUrl} />
        </div>
      </div>
    </section>
  );
}
