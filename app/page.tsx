import { CTABanner } from "../components/home/CTABanner";
import { FeaturedProducts } from "../components/home/FeaturedProducts";
import { HeroSection } from "../components/home/HeroSection";
import { WhatWeDoSection } from "../components/home/WhatWeDoSection";
import { WhyChooseUs } from "../components/home/WhyChooseUs";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhatWeDoSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <CTABanner />
    </>
  );
}
