import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SpecialOffersSection from "@/components/SpecialOffersSection";
import AllItemsSection from "@/components/AllItemsSection";
import menuData from "@/data/menu.json";
import { getMenuData } from "@/lib/menuData";

export const metadata = {
  title: `Menu — ${menuData.site.restaurantName}`,
  description: `Special offers and full menu — ${menuData.site.tagline}`,
};

// Same JSON as home: /data/menu.json — imported through getMenuData().
export default function MenuPage() {
  const data = getMenuData();
  const { site, specialOffers, categories } = data;

  return (
    <>
      <Header site={site} activePath="/menu" />
      <main id="main-content" className="flex-1">
        <SpecialOffersSection specialOffers={specialOffers} />
        <AllItemsSection categories={categories} />
      </main>
      <Footer site={site} showOrderLinks />
    </>
  );
}
