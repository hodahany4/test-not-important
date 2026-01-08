import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import clothing1 from "@/assets/clothing-1.jpg";
import clothing2 from "@/assets/clothing-2.jpg";
import clothing3 from "@/assets/clothing-3.jpg";
import clothing4 from "@/assets/clothing-4.jpg";
import clothing5 from "@/assets/clothing-5.jpg";
import clothing6 from "@/assets/clothing-6.jpg";
import accessory1 from "@/assets/accessory-1.jpg";
import accessory2 from "@/assets/accessory-2.jpg";
import accessory3 from "@/assets/accessory-3.jpg";

const clothingItems = [
  { id: 1, name: "Silk Button Blouse", brand: "Everlane", price: 128, image: clothing1, category: "Tops" },
  { id: 2, name: "Tailored Camel Blazer", brand: "COS", price: 275, image: clothing2, category: "Outerwear" },
  { id: 3, name: "Flowing Midi Dress", brand: "Reformation", price: 198, image: clothing3, category: "Dresses" },
  { id: 4, name: "Wide-Leg Trousers", brand: "Theory", price: 245, image: clothing4, category: "Bottoms" },
  { id: 5, name: "Cashmere Ribbed Sweater", brand: "Vince", price: 365, image: clothing5, category: "Tops" },
  { id: 6, name: "Pleated Maxi Skirt", brand: "Aritzia", price: 168, image: clothing6, category: "Bottoms" },
  { id: 7, name: "Leather Tote Bag", brand: "Mansur Gavriel", price: 495, image: accessory1, category: "Accessories" },
  { id: 8, name: "Silk Neck Scarf", brand: "Totême", price: 145, image: accessory2, category: "Accessories" },
  { id: 9, name: "Gold Circle Jewelry Set", brand: "Mejuri", price: 225, image: accessory3, category: "Accessories" },
];

const categories = ["All", "Tops", "Dresses", "Outerwear", "Bottoms", "Accessories"];

const ClothingGallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? clothingItems 
    : clothingItems.filter(item => item.category === activeCategory);

  return (
    <section id="collection" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Collection
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight">
              Curated <span className="text-gradient">Pieces</span>
            </h2>
          </div>
          
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button 
                key={category}
                variant={activeCategory === category ? "default" : "pill"}
                size="sm"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Gallery grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Link
              to={`/product/${item.id}`}
              key={item.id}
              className="group relative animate-fade-up block"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image container */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-card mb-4">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-smooth" />
                
                {/* Quick actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-smooth">
                  <button 
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:bg-background transition-smooth"
                  >
                    <Heart className="w-5 h-5 text-foreground" />
                  </button>
                  <button 
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:bg-background transition-smooth"
                  >
                    <Eye className="w-5 h-5 text-foreground" />
                  </button>
                </div>
                
                {/* Try-on button */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-smooth">
                  <Button variant="hero" className="w-full" onClick={(e) => e.preventDefault()}>
                    Try On Virtually
                  </Button>
                </div>
                
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              
              {/* Product info */}
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{item.brand}</p>
                <h3 className="font-display text-lg font-medium text-foreground">{item.name}</h3>
                <p className="text-lg font-semibold text-foreground">${item.price}</p>
              </div>
            </Link>
          ))}
        </div>
        
        {/* View all button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Collection
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ClothingGallery;
