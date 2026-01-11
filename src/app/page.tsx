import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedMenu from "@/components/FeaturedMenu";
import BrandStory from "@/components/BrandStory";
import WhyTOT from "@/components/WhyTOT";
import Location from "@/components/Location";
import SocialProof from "@/components/SocialProof";
import Footer from "@/components/Footer";
import FullMenu from "@/components/FullMenu";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedMenu />
      <FullMenu />
      <div id="story">
        <BrandStory />
      </div>
      <WhyTOT />
      <Location />
      <SocialProof />
      <Footer />
    </main>
  );
}
