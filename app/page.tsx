import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import FeaturedCategories from "@/components/home/FeaturedCategories";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Marquee />
      <FeaturedCategories />
    </div>
  );
}
