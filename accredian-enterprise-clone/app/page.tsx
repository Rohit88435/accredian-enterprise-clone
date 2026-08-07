import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import GapSignals from "@/components/GapSignals";
import Tracks from "@/components/Tracks";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <GapSignals />
      <Tracks />
      <Stats />
      <Process />
      <Testimonials />
      <LeadForm />
      <Footer />
    </main>
  );
}
