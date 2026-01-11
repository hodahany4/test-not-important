import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ClothingGallery from "@/components/ClothingGallery";
import HowItWorks from "@/components/HowItWorks";
import TryOnSection from "@/components/TryOnSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ClothingGallery />
        <HowItWorks />
        <TryOnSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
