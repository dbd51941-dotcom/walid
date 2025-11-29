import { Leaf, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import encgLogo from "@/assets/encg-logo.png";

export const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary text-primary-foreground">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl">EcoBags</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              À propos
            </Link>
            <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
            <div className="flex items-center gap-2 text-muted-foreground">
              <img src={encgLogo} alt="ENCG Settat" className="w-8 h-8 object-contain" />
              <span>encg settat 2025 2026</span>
            </div>
            <div className="flex items-center gap-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            © 2025 EcoBags. Tous droits réservés.
          </div>
        </div>
      </div>
    </footer>
  );
};
