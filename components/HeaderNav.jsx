"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

function navLinkClass(href, activePath, variant) {
  const isActive =
    href === "/menu" ? activePath === "/menu" : href === "/" && activePath === "/";

  if (variant === "mobile") {
    return `block w-full min-h-[48px] px-4 py-3 text-base font-medium transition-colors ${
      isActive
        ? "bg-[#f5e6ea] text-[#8b1538]"
        : "text-[#2d2d2d] hover:bg-[#faf3d8] hover:text-[#8b1538]"
    }`;
  }

  return `inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "text-[#8b1538] underline decoration-2 decoration-[#d4af37] underline-offset-4"
      : "text-[#2d2d2d] hover:text-[#8b1538]"
  }`;
}

/**
 * Desktop (md+): inline links. Small screens: hamburger + dropdown panel.
 */
export default function HeaderNav({ nav, activePath = "/" }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const btnRef = useRef(null);
  const panelRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    const onPointerDown = (e) => {
      if (btnRef.current?.contains(e.target)) return;
      if (panelRef.current?.contains(e.target)) return;
      close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [open, close]);

  return (
    <>
      <nav aria-label="Main" className="hidden items-center gap-1 md:flex md:gap-4">
        {nav.map(({ href, label }) => (
          <Link key={href + label} href={href} className={navLinkClass(href, activePath, "desktop")}>
            {label}
          </Link>
        ))}
      </nav>

      <div className="relative md:hidden">
        <button
          ref={btnRef}
          type="button"
          id={`${menuId}-button`}
          aria-expanded={open}
          aria-controls={`${menuId}-panel`}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sm border-2 border-[#d4af37]/60 bg-[#faf8f3] text-[#5c0a1a] transition-colors hover:border-[#8b1538] hover:bg-[#f5f0e6] focus-visible:outline focus-visible:ring-2 focus-visible:ring-[#8b1538]"
        >
          {open ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {open ? (
          <div
            ref={panelRef}
            id={`${menuId}-panel`}
            aria-labelledby={`${menuId}-button`}
            className="absolute right-0 top-[calc(100%+0.5rem)] z-[60] min-w-[min(100vw-2rem,280px)] overflow-hidden rounded-sm border-2 border-[#d4af37] bg-[#fffcf7] py-1 shadow-xl ring-1 ring-black/5"
          >
            <nav aria-label="Main" className="flex flex-col">
              {nav.map(({ href, label }) => (
                <Link
                  key={href + label}
                  href={href}
                  className={navLinkClass(href, activePath, "mobile")}
                  onClick={close}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        ) : null}
      </div>
    </>
  );
}
