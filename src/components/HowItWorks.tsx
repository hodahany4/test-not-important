import { Upload, Wand2, ShoppingBag, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Your Photo",
    description: "Take or upload a full-body photo in well-lit conditions for best results."
  },
  {
    icon: Wand2,
    title: "Choose Your Style",
    description: "Browse our curated collection and select the pieces you want to try on."
  },
  {
    icon: CheckCircle,
    title: "See the Fit",
    description: "Our AI instantly shows you how each piece looks on your body."
  },
  {
    icon: ShoppingBag,
    title: "Shop with Confidence",
    description: "Add your favorites to bag knowing exactly how they'll look on you."
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            How It Works
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-4">
            Try Before You <span className="text-gradient">Buy</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered virtual try-on makes online shopping as confident as in-store.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative p-6 rounded-2xl bg-background shadow-soft animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                {index + 1}
              </div>
              
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="font-display text-xl font-medium mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
