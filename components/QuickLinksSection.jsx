import OrderButtons from "./OrderButtons";
import FloatingIcons from "./FloatingIcons";

/**
 * Address, map, and ordering — all copy/URLs from menu.json `site`.
 */
export default function QuickLinksSection({ site }) {
  return (
    <section
      id="contact-location"
      className="relative scroll-mt-24 border-y border-[#d4af37]/35 bg-[#faf8f3] py-12 sm:py-16"
    >
      <FloatingIcons />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-lg opacity-40" aria-hidden>
            🍃
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[#3d3d3d] sm:text-3xl">
            Visit us
          </h2>
        </div>
        <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-[#4a4a4a] sm:text-lg">
          {site.address}
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-start">
          <div className="rsvp-card space-y-3 p-6">
            <p>
              <span className="font-semibold text-[#2d2d2d]">Phone: </span>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-[#8b1538] underline-offset-2 hover:underline">
                {site.phone}
              </a>
            </p>
            <p>
              <span className="font-semibold text-[#2d2d2d]">Email: </span>
              <a href={`mailto:${site.email}`} className="text-[#8b1538] underline-offset-2 hover:underline">
                {site.email}
              </a>
            </p>
            <OrderButtons zomatoOrderUrl={site.zomatoOrderUrl} swiggyOrderUrl={site.swiggyOrderUrl} />
          </div>
          <div className="rsvp-card overflow-hidden p-1">
            <div className="aspect-video w-full overflow-hidden rounded-sm bg-[#e8e4dc]">
              <iframe
                title="Restaurant location map"
                src={site.mapEmbedUrl}
                className="h-full min-h-[220px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* Set mapEmbedUrl in /data/menu.json to your Google Maps embed URL */}
            <p className="px-3 py-2 text-xs text-[#6b6b6b]">
              Map placeholder coordinates — replace <code className="rounded bg-[#eee] px-1">mapEmbedUrl</code> in{" "}
              <code className="rounded bg-[#eee] px-1">data/menu.json</code> with your embed link.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
