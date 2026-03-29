import AppImage from "@/components/AppImage";

function MenuItemRow({ item }) {
  const hasDiscount = item.todayPrice != null && item.todayPrice !== item.normalPrice;

  return (
    <li className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#d4af37]/20 py-3 last:border-0">
      <div className="min-w-0 flex-1">
        <p className="font-medium text-[#2d2d2d]">{item.name}</p>
        <p className="text-sm text-[#6b6b6b]">{item.quantity}</p>
      </div>
      <div className="flex shrink-0 items-baseline gap-2 text-right">
        {hasDiscount ? (
          <>
            <span className="text-sm text-[#9a9a9a] line-through">₹{item.normalPrice}</span>
            <span className="text-lg font-semibold text-[#8b1538]">₹{item.todayPrice}</span>
          </>
        ) : (
          <span className="text-lg font-semibold text-[#2d2d2d]">₹{item.normalPrice}</span>
        )}
      </div>
    </li>
  );
}

/** One category from menu.json `categories` with inner scroll on long lists. */
export default function CategoryCard({ category }) {
  const headerImage = category.items?.[0]?.imageUrl;

  return (
    <article className="rsvp-card flex h-full min-w-[min(100%,320px)] max-w-[320px] flex-col sm:min-w-[300px] md:min-w-[340px]">
      <div className="ghost-header relative min-h-[100px] overflow-hidden border-b-2 border-[#d4af37]/40 bg-gradient-to-br from-[#faf3d8]/80 to-[#f5f0e6] px-4 py-5">
        {headerImage ? (
          <div className="pointer-events-none absolute inset-0">
            <AppImage src={headerImage} alt="" fill className="object-cover opacity-20" sizes="340px" />
          </div>
        ) : null}
        <p className="font-[family-name:var(--font-display)] text-2xl text-[#5c0a1a]">{category.categoryName}</p>
        <p className="mt-1 text-sm uppercase tracking-widest text-[#6b5344]">{category.subCategory}</p>
      </div>
      <div className="kolam-pattern max-h-[min(60vh,420px)] flex-1 overflow-y-auto px-3 sm:px-4">
        <ul className="py-2">
          {category.items?.map((item) => (
            <MenuItemRow key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </article>
  );
}
