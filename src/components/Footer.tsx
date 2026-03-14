import { Coffee } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 bg-background">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Coffee className="w-5 h-5 text-primary" />
          <span className="font-display font-semibold text-foreground">Balance Brew</span>
        </div>
        <div className="flex gap-8 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#menu" className="hover:text-foreground transition-colors">Menu</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2025 Balance Brew Cafe. Pune, India.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
