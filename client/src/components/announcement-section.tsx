import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Instagram, ExternalLink, Sparkles, X } from "lucide-react";

export default function AnnouncementSection() {
  const [showModal, setShowModal] = useState(false);
  const [showTopBanner, setShowTopBanner] = useState(false);

  useEffect(() => {
    // Check if user has seen the modal before
    const hasSeenModal = localStorage.getItem('instagram-modal-seen');
    if (!hasSeenModal) {
      // Show modal after a short delay
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      // Show top banner if modal was seen before
      setShowTopBanner(true);
    }
  }, []);

  const handleInstagramLink = () => {
    window.open("https://instagram.com/shoe_doctor_taiwan", "_blank");
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setShowTopBanner(true);
    localStorage.setItem('instagram-modal-seen', 'true');
  };

  const handleCloseBanner = () => {
    setShowTopBanner(false);
    // Reset CSS variable when banner is closed
    document.documentElement.style.setProperty('--banner-height', '0px');
  };

  // Update CSS variable when banner shows/hides
  useEffect(() => {
    if (showTopBanner) {
      document.documentElement.style.setProperty('--banner-height', '40px');
    } else {
      document.documentElement.style.setProperty('--banner-height', '0px');
    }
  }, [showTopBanner]);

  const instagramPosts = [
    {
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      description: "LV經典包款完美修復"
    },
    {
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      description: "精品鞋履鍍膜護理"
    },
    {
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      description: "專業補色技術展示"
    },
    {
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      description: "高端行李箱護理成果"
    }
  ];

  return (
    <>
      {/* Top Banner */}
      {showTopBanner && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 shadow-lg" data-testid="top-banner">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm">
              <Instagram className="w-4 h-4" />
              <span>追蹤我們的 Instagram @shoe_doctor_taiwan 獲取最新作品更新</span>
            </div>
            <button 
              onClick={handleCloseBanner}
              className="text-white hover:text-gray-200 transition-colors"
              data-testid="close-banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Instagram Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="instagram-modal">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2 text-2xl font-serif">
              <Sparkles className="w-6 h-6 text-accent" />
              <span>追蹤我們的 Instagram</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground text-center">
              第一手掌握最新作品與護理技術分享
            </p>
            
            {/* Instagram Preview Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {instagramPosts.map((post, index) => (
                <Card 
                  key={index} 
                  className="group cursor-pointer overflow-hidden hover-lift"
                  onClick={handleInstagramLink}
                  data-testid={`modal-instagram-post-${index}`}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.description}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                      {post.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center space-y-4">
              <Button 
                onClick={handleInstagramLink}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover-lift flex items-center space-x-3 mx-auto"
                data-testid="modal-instagram-button"
              >
                <Instagram className="w-6 h-6" />
                <span>追蹤 @shoe_doctor_taiwan</span>
                <ExternalLink className="w-4 h-4" />
              </Button>

              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>每日作品更新</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>護理技巧分享</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>客戶真實評價</span>
                </div>
              </div>

              <Button 
                variant="outline" 
                onClick={handleCloseModal}
                className="mt-4"
                data-testid="modal-close-button"
              >
                稍後再說
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}