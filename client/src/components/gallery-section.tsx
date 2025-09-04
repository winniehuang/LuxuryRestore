import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Tag, Palette, Crown, Leaf, ArrowRight } from "lucide-react";

export default function GallerySection() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const galleryItems = [
    {
      beforeImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "精品包包清潔修復",
      description: "LV經典款深度清潔護理，恢復原有光澤",
      feature: "香奈兒、愛馬仕專業護理",
      icon: Star
    },
    {
      beforeImage: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "精品鞋履護理",
      description: "專業清潔與鍍膜保護，延長使用壽命",
      feature: "一年保固服務",
      icon: Tag
    },
    {
      beforeImage: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "顏色修復染色",
      description: "專業補色技術，讓受損皮革重獲新生",
      feature: "客製化調色服務",
      icon: Palette
    },
    {
      beforeImage: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "行李箱修復",
      description: "專業旅行箱護理，讓您的旅程更加優雅",
      feature: "全面檢修服務",
      icon: Tag
    },
    {
      beforeImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "皮革深度護理",
      description: "使用專業級清潔劑，溫和呵護每寸皮革",
      feature: "環保清潔配方",
      icon: Leaf
    },
    {
      beforeImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "奢華品牌專業護理",
      description: "針對不同品牌特性，提供客製化護理方案",
      feature: "頂級品牌專業",
      icon: Crown
    }
  ];

  const handleViewMore = () => {
    // Create a more engaging LINE contact flow
    window.open("https://line.me/R/oainfo/@shoe-doctor-taiwan", "_blank");
  };

  const handleLineConsultation = (itemTitle: string) => {
    // Create pre-filled message for specific service
    const message = encodeURIComponent(`您好！我對「${itemTitle}」的服務很感興趣，想了解更多詳細資訊和報價。`);
    window.open(`https://line.me/R/msg/text/?${message}`, "_blank");
  };

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4" data-testid="gallery-title">
            成果展示
          </h2>
          <p className="text-xl text-muted-foreground mb-4" data-testid="gallery-subtitle">
            見證專業技術的蛻變奇蹟
          </p>
          <p className="text-sm text-muted-foreground" data-testid="gallery-instruction">
            滑鼠移至圖片上查看修復前後對比
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <Card 
              key={index} 
              className="bg-card shadow-lg overflow-hidden hover-lift cursor-pointer group" 
              data-testid={`gallery-item-${index}`}
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleLineConsultation(item.title)}
            >
              <div className="relative h-48 overflow-hidden">
                {/* Before Image */}
                <img 
                  src={item.beforeImage} 
                  alt={`${item.title} - 修復前`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    hoveredItem === index ? 'opacity-0' : 'opacity-100'
                  }`}
                  data-testid={`gallery-before-image-${index}`}
                />
                {/* After Image */}
                <img 
                  src={item.afterImage} 
                  alt={`${item.title} - 修復後`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    hoveredItem === index ? 'opacity-100' : 'opacity-0'
                  }`}
                  data-testid={`gallery-after-image-${index}`}
                />
                
                {/* Before/After Labels */}
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded transition-all duration-300 ${
                    hoveredItem === index 
                      ? 'bg-green-500 text-white' 
                      : 'bg-red-500 text-white'
                  }`}>
                    {hoveredItem === index ? '修復後' : '修復前'}
                  </span>
                </div>

                {/* Arrow Indicator */}
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredItem === index ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="bg-black/50 rounded-full p-3">
                    <ArrowRight className="h-6 w-6 text-white" />
                  </div>
                </div>

                {/* LINE Contact Overlay */}
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredItem === index ? 'opacity-100' : 'opacity-0'
                }`}>
                  <Button 
                    variant="secondary"
                    size="sm"
                    className="line-button text-white border-none flex items-center space-x-2"
                    data-testid={`gallery-line-button-${index}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.628-.629.628M24 10.314C24 4.943 18.615.572 12.017.572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                    </svg>
                    <span>LINE諮詢此服務</span>
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors" data-testid={`gallery-title-${index}`}>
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
            className="line-button text-white px-8 py-4 rounded-lg font-semibold text-lg hover-lift flex items-center space-x-3"
            data-testid="button-view-more"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.628-.629.628M24 10.314C24 4.943 18.615.572 12.017.572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
            </svg>
            <span>查看更多作品</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
