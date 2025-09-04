import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function PricingSection() {
  const shoesPricing = [
    { service: "精品鞋款", cleaning: "NT$ 550up", coating: "NT$ 500up" }
  ];

  const bagsPricing = [
    { type: "精品包", small: "NT$ 900up", medium: "NT$ 1,100up", large: "NT$ 1,300up" },
    { type: "帆布、牛仔精品包", small: "NT$ 1,600up", medium: "NT$ 1,800up", large: "NT$ 2,000up" },
    { type: "LV苯染皮材質", small: "NT$ 1,900up", medium: "NT$ 2,100up", large: "NT$ 2,300up" },
    { type: "香奈兒、愛馬仕", small: "NT$ 1,900up", medium: "NT$ 2,200up", large: "NT$ 2,500up" }
  ];

  const walletPricing = [
    { type: "精品短夾", price: "NT$ 1,000up" },
    { type: "精品中長夾", price: "NT$ 1,200up" },
    { type: "香奈兒、愛馬仕短夾", price: "NT$ 1,500up" },
    { type: "香奈兒、愛馬仕中長夾", price: "NT$ 2,000up" }
  ];

  const colorRestorationPricing = [
    { type: "精品皮革類", price: "NT$ 4,000起" },
    { type: "精品漆皮", price: "NT$ 6,000起" },
    { type: "香奈兒、愛馬仕皮革類", price: "NT$ 5,000起" },
    { type: "香奈兒、愛馬仕漆皮", price: "NT$ 7,000起" }
  ];

  const coatingServices = {
    addon: [
      { type: "精品鞋", price: "NT$ 500up" },
      { type: "精品包、皮衣", price: "NT$ 1,500up" },
      { type: "香奈兒、愛馬仕", price: "NT$ 2,500up" },
      { type: "皮夾", price: "NT$ 800up" }
    ],
    full: [
      { type: "精品鞋", price: "NT$ 2,000up" },
      { type: "精品包、皮衣", price: "NT$ 3,000up" },
      { type: "香奈兒、愛馬仕", price: "NT$ 4,500up" },
      { type: "皮夾", price: "NT$ 2,000up" }
    ]
  };

  const specialPricing = [
    { type: "精品後背包（不分尺寸）", price: "NT$ 2,500up" },
    { type: "LV三合一款", price: "NT$ 2,200up" },
    { type: "精品旅行袋（不分尺寸）", price: "NT$ 2,500up" },
    { type: "LV苯染皮行李袋", price: "NT$ 3,500up" }
  ];

  return (
    <section id="pricing" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4" data-testid="pricing-title">
            詳細價格表
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="pricing-subtitle">
            透明化收費，專業品質保證
          </p>
        </div>

        {/* Shoes Pricing */}
        <div className="mb-12">
          <h3 className="text-2xl font-serif font-semibold mb-6 text-primary" data-testid="shoes-pricing-title">
            精品鞋款服務
          </h3>
          <Card className="overflow-hidden shadow-lg" data-testid="shoes-pricing-table">
            <div className="luxury-gradient text-white">
              <div className="grid grid-cols-3 gap-4 px-6 py-4">
                <div className="font-semibold">服務項目</div>
                <div className="text-center font-semibold">基礎清潔</div>
                <div className="text-center font-semibold">鍍膜保護</div>
              </div>
            </div>
            <CardContent className="p-0">
              {shoesPricing.map((item, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-border pricing-highlight" data-testid={`shoes-pricing-row-${index}`}>
                  <div className="font-medium">{item.service}</div>
                  <div className="text-center font-semibold text-primary">{item.cleaning}</div>
                  <div className="text-center font-semibold text-primary">{item.coating}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Bags Pricing */}
        <div className="mb-12">
          <h3 className="text-2xl font-serif font-semibold mb-6 text-primary" data-testid="bags-pricing-title">
            精品包包清潔
          </h3>
          <Card className="overflow-hidden shadow-lg" data-testid="bags-pricing-table">
            <div className="luxury-gradient text-white">
              <div className="grid grid-cols-4 gap-4 px-6 py-4">
                <div className="font-semibold">包款類型</div>
                <div className="text-center font-semibold">35cm以下</div>
                <div className="text-center font-semibold">35-45cm</div>
                <div className="text-center font-semibold">45cm以上</div>
              </div>
            </div>
            <CardContent className="p-0">
              {bagsPricing.map((item, index) => (
                <div key={index} className="grid grid-cols-4 gap-4 px-6 py-4 border-b border-border pricing-highlight" data-testid={`bags-pricing-row-${index}`}>
                  <div className="font-medium">{item.type}</div>
                  <div className="text-center font-semibold text-primary">{item.small}</div>
                  <div className="text-center font-semibold text-primary">{item.medium}</div>
                  <div className="text-center font-semibold text-primary">{item.large}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Special Items Pricing */}
        <div className="mb-12">
          <h3 className="text-2xl font-serif font-semibold mb-6 text-primary" data-testid="special-items-title">
            特殊商品定價
          </h3>
          <Card className="shadow-lg" data-testid="special-items-pricing">
            <CardContent className="p-6">
              <div className="space-y-3">
                {specialPricing.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-muted rounded pricing-highlight" data-testid={`special-item-${index}`}>
                    <span>{item.type}</span>
                    <span className="font-semibold text-primary">{item.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wallet and Color Restoration Pricing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-lg" data-testid="wallet-pricing-card">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-primary">皮夾清潔</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {walletPricing.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-muted rounded pricing-highlight" data-testid={`wallet-pricing-${index}`}>
                    <span>{item.type}</span>
                    <span className="font-semibold text-primary">{item.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg" data-testid="color-restoration-card">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-primary">補色修復</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {colorRestorationPricing.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-muted rounded pricing-highlight" data-testid={`color-restoration-${index}`}>
                    <span>{item.type}</span>
                    <span className="font-semibold text-primary">{item.price}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4" data-testid="color-restoration-note">
                * 多一色+NT$1,000，多兩色+NT$2,000
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Coating Services */}
        <Card className="shadow-lg" data-testid="coating-services-card">
          <CardHeader>
            <CardTitle className="text-xl font-serif text-primary">鍍膜服務</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-semibold mb-3" data-testid="addon-coating-title">加購鍍膜</h5>
                <div className="space-y-2">
                  {coatingServices.addon.map((item, index) => (
                    <div key={index} className="flex justify-between pricing-highlight p-2 rounded" data-testid={`addon-coating-${index}`}>
                      <span>{item.type}</span>
                      <span className="font-semibold text-primary">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h5 className="font-semibold mb-3" data-testid="full-coating-title">全新鍍膜</h5>
                <div className="space-y-2">
                  {coatingServices.full.map((item, index) => (
                    <div key={index} className="flex justify-between pricing-highlight p-2 rounded" data-testid={`full-coating-${index}`}>
                      <span>{item.type}</span>
                      <span className="font-semibold text-primary">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-accent/10 rounded-lg" data-testid="coating-warranty">
              <p className="text-sm text-accent-foreground">
                <Shield className="inline mr-2 h-4 w-4" />
                新品鍍膜保固一年內來清潔一律95折、鍍膜無限次數免收費
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
