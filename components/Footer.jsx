import Link from "next/link";
import OrderButtons from "./OrderButtons";

/**
 * @param {object} props.site — from menu.json `site`
 * @param {boolean} [props.showOrderLinks]
 */
export default function Footer({ site, showOrderLinks = true }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-2 border-[#d4af37]/60 bg-[#f5f0e6]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[#3d3d3d]">
              {site.restaurantName}
            </h2>
            <p className="text-sm leading-relaxed text-[#4a4a4a]">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
            <Link href="/" className="text-[#2d2d2d] hover:text-[#8b1538]">
              Home
            </Link>
            <Link href="/menu" className="text-[#2d2d2d] hover:text-[#8b1538]">
              Menu
            </Link>
            <Link href="/#contact-location" className="text-[#2d2d2d] hover:text-[#8b1538]">
              Contact / Location
            </Link>
          </nav>
          <div className="space-y-2 text-sm text-[#4a4a4a]">
            <p>Social: add your links in the footer component or extend menu.json.</p>
            <p className="flex flex-wrap gap-3">
              <span className="opacity-70">Instagram</span>
              <span className="opacity-70">Facebook</span>
            </p>
          </div>
        </div>
        {showOrderLinks ? (
          <div className="mt-8 border-t border-[#d4af37]/30 pt-8">
            <OrderButtons zomatoOrderUrl={site.zomatoOrderUrl} swiggyOrderUrl={site.swiggyOrderUrl} />
          </div>
        ) : null}
        <p className="mt-8 text-center text-xs text-[#6b6b6b]">
          © {year} {site.restaurantName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
