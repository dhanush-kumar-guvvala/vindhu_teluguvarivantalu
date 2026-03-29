import AppImage from "@/components/AppImage";
import FloatingIcons from "./FloatingIcons";

/**
 * Location & ambience grid — all content from menu.json `ambienceGallery`.
 */
export default function AmbienceGallery({ items }) {
  if (!items?.length) return null;

  return (
    <section
      className="relative border-b border-[#d4af37]/25 bg-[#faf8f3] py-10 sm:py-14"
      aria-labelledby="ambience-gallery-heading"
    >
      <FloatingIcons />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6">
          <p className="mb-1 text-xs uppercase tracking-[0.25em] text-[#6b5344]">Visit us</p>
          <h2 id="ambience-gallery-heading" className="font-[family-name:var(--font-display)] text-3xl text-[#3d3d3d] sm:text-4xl">
            Location & ambience
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-5">
          {items.map((item, i) => (
            <li
              key={item.id}
              className={`relative aspect-[4/3] overflow-hidden rounded-sm border-2 border-[#d4af37]/45 bg-[#ebe4d6] shadow-sm transition-shadow duration-300 hover:border-[#d4af37] hover:shadow-md ${
                i === 0 ? "ring-2 ring-[#d4af37]/60 ring-offset-2 ring-offset-[#faf8f3]" : ""
              }`}
            >
              <AppImage
                src={item.imageUrl}
                alt={item.alt || item.caption || "Restaurant ambience"}
                fill
                className="object-cover transition duration-500 ease-out hover:scale-105"
                sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 20vw"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-2 py-2 pt-8 sm:px-3 sm:py-3 sm:pt-10">
                <p className="text-xs font-medium text-[#faf8f3] sm:text-sm">{item.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
