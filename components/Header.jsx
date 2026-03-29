import AppImage from "@/components/AppImage";
import HeaderNav from "@/components/HeaderNav";
import Link from "next/link";

/**
 * @param {object} props
 * @param {object} props.site — from menu.json `site`
 * @param {string} [props.activePath] — '/' | '/menu'
 */
export default function Header({ site, activePath = "/" }) {
  const logoSrc = site.logoUrl;
  const nav = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/#contact-location", label: "Contact / Location" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#d4af37]/40 bg-[#faf8f3]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <AppImage
            src={logoSrc}
            alt={`${site.restaurantName} logo`}
            width={160}
            height={44}
            className="h-10 w-auto object-contain sm:h-11"
            priority
          />
        </Link>
        <HeaderNav nav={nav} activePath={activePath} />
      </div>
    </header>
  );
}
