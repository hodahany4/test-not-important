import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clothingItems } from "@/data/products";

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
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Link
              to={`/product/${item.id}`}
              key={item.id}
              className="group relative animate-fade-up block"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-card mb-4">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-smooth" />
                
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
                
                <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-smooth">
                  <Button variant="hero" className="w-full" onClick={(e) => e.preventDefault()}>
                    Try On Virtually
                  </Button>
                </div>
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              
              {/* Product Details */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{item.brand}</p>
                  <p className="text-xs text-muted-foreground">{item.material}</p>
                </div>
                <h3 className="font-display text-lg font-medium text-foreground">{item.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                
                {/* Price and Colors */}
                <div className="flex items-center justify-between pt-2">
                  <p className="text-lg font-semibold text-foreground">${item.price}</p>
                  <div className="flex items-center gap-1.5">
                    {item.colors.map((color, i) => (
                      <span 
                        key={i} 
                        className="text-xs text-muted-foreground"
                      >
                        {color}{i < item.colors.length - 1 ? "," : ""}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Available Sizes */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.sizes.slice(0, 5).map((size) => (
                    <span 
                      key={size}
                      className="px-2.5 py-1 bg-muted text-muted-foreground text-xs rounded-md font-medium"
                    >
                      {size}
                    </span>
                  ))}
                  {item.sizes.length > 5 && (
                    <span className="px-2.5 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium">
                      +{item.sizes.length - 5} more
                    </span>
                  )}
                </div>

                {/* Fit Info */}
                <p className="text-xs text-muted-foreground pt-1">
                  Fit: {item.fit}
                </p>
              </div>
            </Link>
          ))}
        </div>
        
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
