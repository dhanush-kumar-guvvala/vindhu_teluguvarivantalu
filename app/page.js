import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeIntro from "@/components/HomeIntro";
import QuickLinksSection from "@/components/QuickLinksSection";
import AmbienceGallery from "@/components/AmbienceGallery";
import { getMenuData } from "@/lib/menuData";

// Data loaded once from /data/menu.json via getMenuData() — single source of truth.
export default function HomePage() {
  const data = getMenuData();
  const { site, ambienceGallery } = data;

  return (
    <>
      <Header site={site} activePath="/" />
      <main id="main-content" className="flex-1">
        <Hero heroImageUrl={site.heroImageUrl} restaurantName={site.restaurantName} />
        <HomeIntro site={site} />
        <QuickLinksSection site={site} />
        <AmbienceGallery items={ambienceGallery} />
      </main>
      <Footer site={site} />
    </>
  );
}
