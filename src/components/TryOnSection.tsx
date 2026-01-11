import { useState } from "react";
import { Upload, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

const TryOnSection = () => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  return (
    <section id="try-on" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Virtual Try-On
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-6">
              Experience Fashion <span className="text-gradient">Your Way</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Upload a photo and see how our collection looks on you. Our AI technology creates realistic previews so you can shop with confidence.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Realistic fit visualization",
                "Works with any body type",
                "Instant results in seconds",
                "Privacy-first - photos aren't stored"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          
          <div 
            className={`relative aspect-[4/5] rounded-2xl border-2 border-dashed transition-smooth ${
              dragActive ? "border-primary bg-primary/5" : "border-border"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-medium mb-2">
                Drop your photo here
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                or click to browse from your device
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="default">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photo
                </Button>
                <Button variant="outline">
                  <Camera className="w-4 h-4 mr-2" />
                  Take Photo
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-6">
                Supports JPG, PNG up to 10MB
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TryOnSection;
