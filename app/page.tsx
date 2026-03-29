import Navbar from "@/components/ui/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/HowItWorks";
import Capabilities from "@/components/sections/Capabilities";
import Benchmarks from "@/components/sections/Benchmarks";
import Accuracy from "@/components/sections/Accuracy";
import SocialProof from "@/components/sections/SocialProof";
import RoiCalculator from "@/components/sections/RoiCalculator";
import Integrations from "@/components/sections/Integrations";
import Pricing from "@/components/sections/Pricing";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Capabilities />
        <Benchmarks />
        <Accuracy />
        <SocialProof />
        <RoiCalculator />
        <Integrations />
        <Pricing />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
