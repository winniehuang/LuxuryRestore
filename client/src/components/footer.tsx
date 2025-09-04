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
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.628-.629.628M24 10.314C24 4.943 18.615.572 12.017.572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                </svg>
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
