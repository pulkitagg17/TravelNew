import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import FeaturesSection from "@/components/features-section";
import RoutesSection from "@/components/routes-section";
import TestimonialsSection from "@/components/testimonials-section";
import CTASection from "@/components/cta-section";

export default async function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <RoutesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}