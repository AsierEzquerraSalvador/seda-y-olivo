import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import MenuSection from "@/components/MenuSection";
import ExperienceSection from "@/components/ExperienceSection";
import GallerySection from "@/components/GallerySection";
import ReservationsSection from "@/components/ReservationsSection";
import LocationSection from "@/components/LocationSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import StickyReserveButton from "@/components/StickyReserveButton";

const CameraScroll = dynamic(() => import("@/components/CameraScroll"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark">
      <Navbar />
      <CameraScroll />
      <MenuSection />
      <ExperienceSection />
      <GallerySection />
      <ReservationsSection />
      <LocationSection />
      <FAQSection />
      <Footer />
      <StickyReserveButton />
    </main>
  );
}
