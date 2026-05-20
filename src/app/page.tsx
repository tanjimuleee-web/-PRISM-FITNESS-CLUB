import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import TrainingPrograms from "@/components/sections/TrainingPrograms";
import ClassSchedule from "@/components/sections/ClassSchedule";
import BeginnerGuide from "@/components/sections/BeginnerGuide";
import MembershipPricing from "@/components/sections/MembershipPricing";
import Trainers from "@/components/sections/Trainers";
import Testimonials from "@/components/sections/Testimonials";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <TrainingPrograms />
      <ClassSchedule />
      <BeginnerGuide />
      <MembershipPricing />
      <Trainers />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
