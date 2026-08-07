import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Pillars from "@/components/landing/Pillars";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-parchment bg-[url('/pattern-star.svg')] bg-[length:120px_120px] bg-repeat">
      <Header />
      <Hero />
      <Pillars />
      <HowItWorks />
      <Footer />
    </main>
  );
}
