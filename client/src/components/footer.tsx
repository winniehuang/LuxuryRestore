import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const services = [
    "精品鞋履清潔",
    "精品包包護理", 
    "顏色修復染色",
    "行李箱修復",
    "鍍膜保護服務"
  ];

  const contactInfo = [
    { icon: "📞", text: "02-2345-6789" },
    { icon: "🟢", text: "@shoe-doctor-taiwan" },
    { icon: "📍", text: "台北市大安區忠孝東路四段123號" },
    { icon: "🕐", text: "週一至週六 10:00-19:00" }
  ];

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4" data-testid="footer-logo">
              <span className="text-2xl">👟</span>
              <span className="text-2xl font-serif font-bold">鞋博士</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md" data-testid="footer-description">
              專業精品皮革護理服務，讓您的奢華精品重新綻放光彩。我們以專業技術與細緻服務，為每一件精品提供最好的呵護。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-line-link">
                <span className="text-xl">🟢</span>
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-facebook-link">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-instagram-link">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-services-title">服務項目</h4>
            <ul className="space-y-2 text-gray-300">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-accent transition-colors"
                    data-testid={`footer-service-${index}`}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-contact-title">聯絡資訊</h4>
            <ul className="space-y-2 text-gray-300">
              {contactInfo.map((item, index) => (
                <li key={index} data-testid={`footer-contact-${index}`}>
                  <span className="mr-2">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400" data-testid="footer-copyright">
          <p>&copy; 2024 鞋博士精品皮革護理. All rights reserved. | 專業、信賴、品質保證</p>
        </div>
      </div>
    </footer>
  );
}
