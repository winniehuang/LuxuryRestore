import { Button } from "@/components/ui/button";
import { ChevronDown, Calculator } from "lucide-react";

export default function HeroSection() {
  const handlePriceCalculator = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLineConsultation = () => {
    // Create engaging LINE consultation flow
    const message = encodeURIComponent("您好！我想了解精品皮革護理服務，請協助我評估需求和報價。");
    window.open(`https://line.me/R/msg/text/?${message}`, "_blank");
  };

  const scrollToNextSection = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(26, 35, 50, 0.7), rgba(26, 35, 50, 0.5)), url('https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&h=1200')`
        }}
      />
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight" data-testid="hero-title">
          精品皮革<br />
          <span className="text-accent">護理專家</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto" data-testid="hero-subtitle">
          專業清潔、修復、染色服務<br />
          讓您的奢華精品重新綻放光彩
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={handlePriceCalculator}
            className="gold-gradient text-primary px-8 py-4 rounded-lg font-semibold text-lg hover-lift"
            data-testid="button-price-calculator"
          >
            <Calculator className="mr-2 h-5 w-5" />
            價格試算
          </Button>
          <Button 
            onClick={handleLineConsultation}
            className="line-button text-white px-8 py-4 rounded-lg font-semibold text-lg hover-lift"
            data-testid="button-line-consultation"
          >
            🟢 立即諮詢
          </Button>
        </div>
      </div>
      
      <button 
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white"
        data-testid="scroll-down-button"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
}
