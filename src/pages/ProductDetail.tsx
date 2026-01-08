import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, Share2, ShoppingBag, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import clothing1 from "@/assets/clothing-1.jpg";
import clothing2 from "@/assets/clothing-2.jpg";
import clothing3 from "@/assets/clothing-3.jpg";
import clothing4 from "@/assets/clothing-4.jpg";
import clothing5 from "@/assets/clothing-5.jpg";
import clothing6 from "@/assets/clothing-6.jpg";
import accessory1 from "@/assets/accessory-1.jpg";
import accessory2 from "@/assets/accessory-2.jpg";
import accessory3 from "@/assets/accessory-3.jpg";

const products = [
  { id: 1, name: "Silk Button Blouse", brand: "Everlane", price: 128, image: clothing1, category: "Tops", description: "A timeless silk button blouse crafted from 100% mulberry silk. Features mother-of-pearl buttons and a relaxed fit that drapes beautifully.", sizes: ["XS", "S", "M", "L", "XL"], colors: ["Ivory", "Blush", "Black"] },
  { id: 2, name: "Tailored Camel Blazer", brand: "COS", price: 275, image: clothing2, category: "Outerwear", description: "Impeccably tailored blazer in a rich camel wool blend. Double-breasted design with horn buttons and structured shoulders.", sizes: ["XS", "S", "M", "L"], colors: ["Camel", "Navy", "Charcoal"] },
  { id: 3, name: "Flowing Midi Dress", brand: "Reformation", price: 198, image: clothing3, category: "Dresses", description: "An effortlessly elegant midi dress with a flattering A-line silhouette. Made from sustainable viscose with a subtle sheen.", sizes: ["XS", "S", "M", "L", "XL"], colors: ["Sage", "Terracotta", "Midnight"] },
  { id: 4, name: "Wide-Leg Trousers", brand: "Theory", price: 245, image: clothing4, category: "Bottoms", description: "High-waisted wide-leg trousers in premium stretch wool. Perfect for the office or elevated evening looks.", sizes: ["0", "2", "4", "6", "8", "10", "12"], colors: ["Black", "Navy", "Cream"] },
  { id: 5, name: "Cashmere Ribbed Sweater", brand: "Vince", price: 365, image: clothing5, category: "Tops", description: "Luxuriously soft ribbed sweater in 100% Grade-A Mongolian cashmere. Relaxed fit with dropped shoulders.", sizes: ["XS", "S", "M", "L"], colors: ["Oatmeal", "Heather Grey", "Camel"] },
  { id: 6, name: "Pleated Maxi Skirt", brand: "Aritzia", price: 168, image: clothing6, category: "Bottoms", description: "Flowing pleated maxi skirt with a high waist and elegant drape. Perfect for transitional dressing.", sizes: ["XS", "S", "M", "L", "XL"], colors: ["Black", "Olive", "Burgundy"] },
  { id: 7, name: "Leather Tote Bag", brand: "Mansur Gavriel", price: 495, image: accessory1, category: "Accessories", description: "Iconic vegetable-tanned leather tote with signature interior. Spacious enough for daily essentials with a timeless design.", sizes: ["One Size"], colors: ["Cognac", "Black", "Sand"] },
  { id: 8, name: "Silk Neck Scarf", brand: "Totême", price: 145, image: accessory2, category: "Accessories", description: "Versatile silk twill scarf in a signature print. Can be worn around the neck, as a headband, or tied to your bag.", sizes: ["One Size"], colors: ["Terracotta", "Navy", "Cream"] },
  { id: 9, name: "Gold Circle Jewelry Set", brand: "Mejuri", price: 225, image: accessory3, category: "Accessories", description: "Delicate 14k gold vermeil jewelry set featuring circle pendant necklace and matching drop earrings.", sizes: ["One Size"], colors: ["Gold", "Silver", "Rose Gold"] },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl mb-4">Product not found</h1>
          <Link to="/#collection">
            <Button variant="outline">Back to Collection</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Back button */}
          <Link
            to="/#collection"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Collection
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Try-on CTA */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-medium text-foreground mb-1">
                      Try It On Virtually
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      See how this piece looks on you with our AI-powered virtual try-on technology.
                    </p>
                    <Button variant="hero" className="w-full sm:w-auto">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Start Virtual Try-On
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="space-y-8">
              {/* Brand & Category */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">{product.brand}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                  {product.category}
                </span>
              </div>

              {/* Name & Price */}
              <div>
                <h1 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-3">
                  {product.name}
                </h1>
                <p className="text-2xl font-semibold text-foreground">${product.price}</p>
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection */}
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">
                  Color: {selectedColor && <span className="text-muted-foreground font-normal">{selectedColor}</span>}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-full border text-sm transition-smooth ${
                        selectedColor === color
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-foreground">
                    Size: {selectedSize && <span className="text-muted-foreground font-normal">{selectedSize}</span>}
                  </h3>
                  <button className="text-sm text-primary hover:text-primary/80 transition-smooth">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-lg border text-sm font-medium transition-smooth ${
                        selectedSize === size
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-foreground hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button variant="hero" size="lg" className="flex-1">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Bag
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={isWishlisted ? "border-primary text-primary" : ""}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-primary" : ""}`} />
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="border-t border-border pt-8 space-y-3">
                {[
                  "Free shipping on orders over $150",
                  "30-day easy returns",
                  "Sustainably sourced materials",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
