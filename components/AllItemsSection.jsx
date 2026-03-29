import FloatingIcons from "./FloatingIcons";
import CategoryCard from "./CategoryCard";

/** Horizontally scrollable category cards — data from menu.json `categories`. */
export default function AllItemsSection({ categories }) {
  if (!categories?.length) return null;

  return (
    <section className="relative bg-[#faf8f3] py-12 sm:py-16" aria-labelledby="all-items-heading">
      <FloatingIcons />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl opacity-35" aria-hidden>
              🍛
            </span>
            <h2 id="all-items-heading" className="font-[family-name:var(--font-display)] text-3xl text-[#3d3d3d] sm:text-4xl">
              Our Menu
            </h2>
          </div>
          <p className="text-sm text-[#6b6b6b]">Swipe sideways to explore categories</p>
        </div>
        <div
          className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden px-4 pb-4 pt-2 [scrollbar-width:thin] sm:mx-0 sm:px-0"
          role="region"
          aria-label="Menu categories — horizontal scroll"
          tabIndex={0}
        >
          {categories.map((category) => (
            <div key={category.id} className="snap-center snap-always shrink-0">
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
