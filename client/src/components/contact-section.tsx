import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Phone, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactForm {
  name: string;
  phone: string;
  service: string;
  description: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    phone: "",
    service: "",
    description: ""
  });

  const { toast } = useToast();

  const submitInquiry = useMutation({
    mutationFn: async (data: ContactForm) => {
      return apiRequest("POST", "/api/inquiries", data);
    },
    onSuccess: () => {
      toast({
        title: "諮詢已送出",
        description: "我們將盡快透過LINE與您聯繫",
      });
      // Reset form
      setFormData({
        name: "",
        phone: "",
        service: "",
        description: ""
      });
      // In a real implementation, redirect to LINE with pre-filled message
      handleLineRedirect();
    },
    onError: () => {
      toast({
        title: "送出失敗",
        description: "請稍後再試或直接透過LINE聯絡我們",
        variant: "destructive",
      });
    }
  });

  const handleLineContact = () => {
    // Create direct LINE contact with consultation message
    const message = encodeURIComponent("您好！我想預約諮詢精品皮革護理服務，請問如何安排？");
    window.open(`https://line.me/R/msg/text/?${message}`, "_blank");
  };

  const handleLineRedirect = () => {
    // Create pre-filled LINE message based on form data
    const message = encodeURIComponent(`您好，我想諮詢${formData.service || '服務'}：

姓名：${formData.name}
電話：${formData.phone}
需求：${formData.description}

請協助我安排後續的服務評估，謝謝！`);
    window.open(`https://line.me/R/msg/text/?${message}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.service) {
      toast({
        title: "請填寫必要資訊",
        description: "姓名、電話和服務項目為必填欄位",
        variant: "destructive",
      });
      return;
    }

    submitInquiry.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 luxury-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4" data-testid="contact-title">
            立即聯絡我們
          </h2>
          <p className="text-xl text-blue-100" data-testid="contact-subtitle">
            讓您的精品重獲新生，體驗專業護理服務
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="space-y-8">
              <div className="flex items-center space-x-4" data-testid="contact-line">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-xl text-primary">🟢</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">LINE 官方帳號</h3>
                  <p className="text-blue-100">@shoe-doctor-taiwan</p>
                </div>
              </div>

              <div className="flex items-center space-x-4" data-testid="contact-phone">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Phone className="text-xl text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">聯絡電話</h3>
                  <p className="text-blue-100">02-2345-6789</p>
                </div>
              </div>

              <div className="flex items-center space-x-4" data-testid="contact-address">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <MapPin className="text-xl text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">服務地址</h3>
                  <p className="text-blue-100">台北市大安區忠孝東路四段123號</p>
                </div>
              </div>

              <div className="flex items-center space-x-4" data-testid="contact-hours">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Clock className="text-xl text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">營業時間</h3>
                  <p className="text-blue-100">
                    週一至週六 10:00-19:00<br />
                    週日 12:00-17:00
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button 
                onClick={handleLineContact}
                className="line-button text-white px-8 py-4 rounded-lg font-semibold text-lg hover-lift w-full md:w-auto"
                data-testid="contact-line-button"
              >
                🟢 立即LINE諮詢
              </Button>
            </div>
          </div>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20" data-testid="contact-form-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif text-white">快速諮詢表單</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-white">姓名 *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="mt-2 bg-white/20 border-white/30 text-white placeholder-blue-200 focus:ring-accent"
                    placeholder="請輸入您的姓名"
                    data-testid="input-name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone" className="text-white">聯絡電話 *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="mt-2 bg-white/20 border-white/30 text-white placeholder-blue-200 focus:ring-accent"
                    placeholder="請輸入聯絡電話"
                    data-testid="input-phone"
                  />
                </div>
                
                <div>
                  <Label htmlFor="service" className="text-white">服務項目 *</Label>
                  <Select onValueChange={(value) => handleInputChange("service", value)} data-testid="select-service">
                    <SelectTrigger className="mt-2 bg-white/20 border-white/30 text-white focus:ring-accent">
                      <SelectValue placeholder="請選擇服務項目" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="shoe-cleaning">精品鞋履清潔</SelectItem>
                      <SelectItem value="bag-cleaning">精品包包護理</SelectItem>
                      <SelectItem value="color-restoration">顏色修復染色</SelectItem>
                      <SelectItem value="luggage-repair">行李箱修復</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="description" className="text-white">詳細說明</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    className="mt-2 bg-white/20 border-white/30 text-white placeholder-blue-200 focus:ring-accent"
                    placeholder="請描述您的需求或上傳照片說明"
                    data-testid="textarea-description"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  disabled={submitInquiry.isPending}
                  className="w-full gold-gradient text-primary px-6 py-3 rounded-lg font-semibold hover-lift"
                  data-testid="button-submit-inquiry"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {submitInquiry.isPending ? "送出中..." : "送出諮詢"}
                </Button>
              </form>
              <p className="text-sm text-blue-200 mt-4 text-center" data-testid="form-note">
                送出後將自動轉至LINE進行後續服務安排
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
