import { Card, CardContent } from "@/components/ui/card";

export default function ServicesSection() {
  const services = [
    {
      icon: "👟",
      title: "精品鞋履清潔",
      description: "專業清潔各式精品鞋款，恢復原有光澤與質感",
      features: [
        "基礎清潔 NT$550up",
        "鍍膜保護 NT$500up",
        "一年保固服務"
      ]
    },
    {
      icon: "👜",
      title: "精品包包護理",
      description: "依尺寸提供不同等級的專業清潔護理服務",
      features: [
        "35cm以下 NT$900up",
        "35-45cm NT$1,100up",
        "45cm以上 NT$1,300up"
      ]
    },
    {
      icon: "🎨",
      title: "顏色修復染色",
      description: "專業補色技術，讓受損皮革重獲新生",
      features: [
        "皮革類 NT$4,000up",
        "漆皮 NT$6,000up",
        "依圖片評估報價"
      ]
    },
    {
      icon: "🧳",
      title: "行李箱修復",
      description: "專業旅行箱護理，讓您的旅程更加優雅",
      features: [
        "精品旅行袋 NT$2,500up",
        "LV苯染皮 NT$3,500up",
        "全面檢修服務"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4" data-testid="services-title">
            專業服務項目
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="services-subtitle">
            從清潔保養到修復染色，提供全方位的精品皮革護理服務
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="service-card hover-lift" data-testid={`service-card-${index}`}>
              <CardContent className="p-8">
                <div className="w-16 h-16 luxury-gradient rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-serif font-semibold mb-4" data-testid={`service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`service-description-${index}`}>
                  {service.description}
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} data-testid={`service-feature-${index}-${featureIndex}`}>
                      • {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
