import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleLineContact = () => {
    // Create engaging LINE contact with pre-filled consultation message
    const message = encodeURIComponent("您好！我想了解鞋博士的精品皮革護理服務，請問可以協助報價嗎？");
    window.open(`https://line.me/R/msg/text/?${message}`, "_blank");
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? "glass-effect border-b border-border" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="text-2xl">👟</div>
            <span className="text-2xl font-serif font-bold text-primary">鞋博士</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("services")}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-services"
            >
              服務項目
            </button>
            <button 
              onClick={() => scrollToSection("pricing")}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-pricing"
            >
              價格表
            </button>
            <button 
              onClick={() => scrollToSection("gallery")}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-gallery"
            >
              作品展示
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-contact"
            >
              聯絡我們
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <Button 
              onClick={handleLineContact}
              className="line-button text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all"
              data-testid="nav-line-button"
            >
              🟢 LINE諮詢
            </Button>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection("services")}
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors w-full text-left"
                data-testid="mobile-nav-services"
              >
                服務項目
              </button>
              <button 
                onClick={() => scrollToSection("pricing")}
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors w-full text-left"
                data-testid="mobile-nav-pricing"
              >
                價格表
              </button>
              <button 
                onClick={() => scrollToSection("gallery")}
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors w-full text-left"
                data-testid="mobile-nav-gallery"
              >
                作品展示
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors w-full text-left"
                data-testid="mobile-nav-contact"
              >
                聯絡我們
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
