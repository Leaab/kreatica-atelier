import { CatalogProvider } from "@/context/CatalogContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import CreationsSection from "@/components/CreationsSection";
import CustomRequestForm from "@/components/CustomRequestForm";
import ProcessSection from "@/components/ProcessSection";
import EventsSection from "@/components/EventsSection";
import B2BSection from "@/components/B2BSection";
import PortfolioGallery from "@/components/PortfolioGallery";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import RequestDrawer from "@/components/RequestDrawer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import MobileStickyCTA from "@/components/MobileStickyCTA";

export default function Home() {
  return (
    <CatalogProvider>
      <Header />
      <main className="pb-20 md:pb-0">
        <Hero />
        <CategorySection />
        <CreationsSection />
        <ProcessSection />
        <EventsSection />
        <B2BSection />
        <CustomRequestForm />
        <PortfolioGallery />
        <ContactSection />
      </main>
      <Footer />
      <RequestDrawer />
      <WhatsAppFloatingButton />
      <MobileStickyCTA />
    </CatalogProvider>
  );
}
