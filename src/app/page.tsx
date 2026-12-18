import { CategoryShowcase } from "@/components/home/category-showcase";
import { FavouritesSection } from "@/components/home/favourites-section";
import { HomeHero } from "@/components/home/home-hero";
import { ProcessCtaSection } from "@/components/home/process-cta-section";
import { SocialSection } from "@/components/home/social-section";
import { StoryAndOfferSections } from "@/components/home/story-offer-sections";

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <HomeHero />
      <CategoryShowcase />
      <FavouritesSection />
      <StoryAndOfferSections />
      <SocialSection />
      <ProcessCtaSection />
    </div>
  );
}
