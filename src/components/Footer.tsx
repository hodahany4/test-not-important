import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
              Virtuoso
            </Link>
            <p className="text-muted-foreground mt-4 max-w-sm">
              Experience the future of fashion shopping with AI-powered virtual try-on technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#collection" className="hover:text-foreground transition-smooth">Collection</a></li>
              <li><a href="#how-it-works" className="hover:text-foreground transition-smooth">How It Works</a></li>
              <li><a href="#try-on" className="hover:text-foreground transition-smooth">Virtual Try-On</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-smooth">Help Center</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Contact Us</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          © 2026 Virtuoso. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
