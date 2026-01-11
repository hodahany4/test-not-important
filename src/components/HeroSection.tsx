import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-accent/30 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Virtual Try-On
            </span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-medium tracking-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            See How It <span className="text-gradient">Fits</span> Before You Buy
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Experience the future of fashion shopping. Upload your photo and virtually try on any piece from our curated collection.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="lg" className="group">
              Start Virtual Try-On
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-smooth" />
            </Button>
            <Button variant="outline" size="lg">
              Browse Collection
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-gradient-to-l from-primary/10 to-transparent blur-3xl pointer-events-none" />
    </section>
  );
};

export default HeroSection;
