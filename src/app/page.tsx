import { HeroSection } from "@/components/HeroSection";
import { MoodSelector } from "@/components/MoodSelector";
import { FeaturedDrinks } from "@/components/FeaturedDrinks";
import { DrinkQuiz } from "@/components/DrinkQuiz";
import { MeetMendi } from "@/components/MeetMendi";
import { ReelsSection } from "@/components/ReelsSection";
import { CommunityWall } from "@/components/CommunityWall";
import { PodcastsSection } from "@/components/PodcastsSection";
import { ProductShelf } from "@/components/ProductShelf";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-mendi-cream)] overflow-x-hidden">
      <HeroSection />
      <MoodSelector />
      <FeaturedDrinks />
      <DrinkQuiz />
      <MeetMendi />
      <ReelsSection />
      <CommunityWall />
      <PodcastsSection />
      <ProductShelf />
      <Newsletter />
      <Footer />
    </main>
  );
}
