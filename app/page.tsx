import Hero from "@/components/sections/Hero";
import IntroducingTim from "@/components/sections/IntroducingTim";
import TrainingContexts from "@/components/sections/TrainingContexts";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/sections/Footer";
import Navigation from "@/components/Navigation";
import FloatingBooking from "@/components/FloatingBooking";

export default function Home() {
  return (
    <>
      <Navigation />
      <FloatingBooking />
      <main>
        <Hero />
        <IntroducingTim />
        <TrainingContexts />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
