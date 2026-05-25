import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FitnessExperience } from "@/components/FitnessExperience";
import { Transformations } from "@/components/Transformations";
import { Programs } from "@/components/Programs";
import { Trainers } from "@/components/Trainers";
import { Facilities } from "@/components/Facilities";
import { LiveEnergy } from "@/components/LiveEnergy";
import { Pricing } from "@/components/Pricing";
import { AppPreview } from "@/components/AppPreview";
import { Testimonials } from "@/components/Testimonials";
import { InstagramWall } from "@/components/InstagramWall";
import { CtaBanner } from "@/components/CtaBanner";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";
import { ChatBot } from "@/components/ChatBot";
import { LoadingScreen } from "@/components/LoadingScreen";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main className="relative">
        <Hero />
        <FitnessExperience />
        <Transformations />
        <Programs />
        <Trainers />
        <Facilities />
        <LiveEnergy />
        <Pricing />
        <AppPreview />
        <Testimonials />
        <InstagramWall />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <FloatingCta />
      <ChatBot />
    </>
  );
}
