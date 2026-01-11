import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, Share2, Ruler, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { clothingItems } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const product = clothingItems.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display mb-4">Product not found</h1>
          <Link to="/">
            <Button>Back to Home</Button>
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
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Collection
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-card">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="lg:py-8">
              <div className="flex items-start justify-between mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {product.category}
                </span>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-smooth">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-smooth">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <p className="text-muted-foreground mb-2">{product.brand}</p>
              <h1 className="font-display text-3xl md:text-4xl font-medium mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold mb-6">${product.price}</p>

              <p className="text-muted-foreground mb-8 leading-relaxed">{product.description}</p>

              {/* Product Details */}
              <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-card rounded-xl">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Material</p>
                  <p className="text-sm font-medium">{product.material}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Fit</p>
                  <p className="text-sm font-medium">{product.fit}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Care</p>
                  <p className="text-sm font-medium">{product.care}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Brand</p>
                  <p className="text-sm font-medium">{product.brand}</p>
                </div>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3">Colors</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className="px-4 py-2 border border-border rounded-full text-sm hover:border-primary hover:text-primary transition-smooth"
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium">Sizes</h3>
                  <button className="text-sm text-primary flex items-center gap-1 hover:underline">
                    <Ruler className="w-4 h-4" />
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className="min-w-12 h-12 px-3 border border-border rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-smooth"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <Button variant="hero" size="lg" className="w-full">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Try It On Virtually
                </Button>
                <Button variant="outline" size="lg" className="w-full">
                  Add to Bag
                </Button>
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
