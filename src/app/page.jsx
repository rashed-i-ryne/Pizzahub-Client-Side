import HeroBanner from "@/components/home/HeroBanner";
import FeaturedMenuSection from "@/components/home/FeaturedMenuSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import ExtraSections from "@/components/home/ExtraSections";

const HomePage = () => {
  return (
    <main className="flex-1">
      <HeroBanner />
      <FeaturedMenuSection />
      <CategoriesSection />
      <ExtraSections />
    </main>
  );
};

export default HomePage;