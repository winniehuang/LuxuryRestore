import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, ExternalLink, Sparkles } from "lucide-react";

export default function AnnouncementSection() {
  const handleInstagramLink = () => {
    window.open("https://instagram.com/shoe_doctor_taiwan", "_blank");
  };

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
    <section className="py-16 bg-gradient-to-r from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Announcement Banner */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-accent/10 px-6 py-3 rounded-full mb-6" data-testid="announcement-badge">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="text-accent font-semibold">最新消息</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4" data-testid="announcement-title">
            追蹤我們的 Instagram
          </h2>
          <p className="text-xl text-muted-foreground mb-6" data-testid="announcement-subtitle">
            第一手掌握最新作品與護理技術分享
          </p>
          
          <Button 
            onClick={handleInstagramLink}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover-lift flex items-center space-x-3 mx-auto"
            data-testid="instagram-main-button"
          >
            <Instagram className="w-6 h-6" />
            <span>追蹤 @shoe_doctor_taiwan</span>
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>

        {/* Instagram Preview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {instagramPosts.map((post, index) => (
            <Card 
              key={index} 
              className="group cursor-pointer overflow-hidden hover-lift"
              onClick={handleInstagramLink}
              data-testid={`instagram-post-${index}`}
            >
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.description}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  data-testid={`instagram-image-${index}`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <CardContent className="p-3">
                <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors" data-testid={`instagram-description-${index}`}>
                  {post.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4" data-testid="instagram-cta-text">
            更多精彩內容與護理秘訣，盡在我們的 Instagram
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground" data-testid="instagram-feature-1">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span>每日作品更新</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground" data-testid="instagram-feature-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span>護理技巧分享</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground" data-testid="instagram-feature-3">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span>客戶真實評價</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}