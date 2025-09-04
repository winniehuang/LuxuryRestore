import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Tag, Palette, Crown, Leaf } from "lucide-react";

export default function GallerySection() {
  const galleryItems = [
    {
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "精品包包清潔修復",
      description: "LV經典款深度清潔護理，恢復原有光澤",
      feature: "香奈兒、愛馬仕專業護理",
      icon: Star
    },
    {
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "精品鞋履護理",
      description: "專業清潔與鍍膜保護，延長使用壽命",
      feature: "一年保固服務",
      icon: Tag
    },
    {
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "顏色修復染色",
      description: "專業補色技術，讓受損皮革重獲新生",
      feature: "客製化調色服務",
      icon: Palette
    },
    {
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "行李箱修復",
      description: "專業旅行箱護理，讓您的旅程更加優雅",
      feature: "全面檢修服務",
      icon: Tag
    },
    {
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "皮革深度護理",
      description: "使用專業級清潔劑，溫和呵護每寸皮革",
      feature: "環保清潔配方",
      icon: Leaf
    },
    {
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "奢華品牌專業護理",
      description: "針對不同品牌特性，提供客製化護理方案",
      feature: "頂級品牌專業",
      icon: Crown
    }
  ];

  const handleViewMore = () => {
    // In a real implementation, this would open LINE app to show more gallery items
    alert("即將開啟 LINE 查看更多作品");
  };

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4" data-testid="gallery-title">
            服務成果展示
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="gallery-subtitle">
            見證專業技術的蛻變奇蹟
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <Card key={index} className="bg-card shadow-lg overflow-hidden hover-lift" data-testid={`gallery-item-${index}`}>
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-48 object-cover"
                data-testid={`gallery-image-${index}`}
              />
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2" data-testid={`gallery-title-${index}`}>
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4" data-testid={`gallery-description-${index}`}>
                  {item.description}
                </p>
                <div className="flex items-center text-accent" data-testid={`gallery-feature-${index}`}>
                  <item.icon className="mr-2 h-4 w-4" />
                  <span className="text-sm">{item.feature}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            onClick={handleViewMore}
            className="line-button text-white px-8 py-4 rounded-lg font-semibold text-lg hover-lift"
            data-testid="button-view-more"
          >
            🟢 查看更多作品
          </Button>
        </div>
      </div>
    </section>
  );
}
