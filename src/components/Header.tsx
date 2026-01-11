import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingBag, User } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
            Virtuoso
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#collection" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
              Collection
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
              How It Works
            </a>
            <a href="#try-on" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
              Virtual Try-On
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted transition-smooth">
              <User className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted transition-smooth relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>

          <button 
            className="md:hidden w-10 h-10 flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <a href="#collection" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Collection
              </a>
              <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                How It Works
              </a>
              <a href="#try-on" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Virtual Try-On
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
