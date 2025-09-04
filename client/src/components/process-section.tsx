export default function ProcessSection() {
  const steps = [
    {
      number: "1",
      title: "LINE諮詢評估",
      description: "透過LINE傳送物品照片，專業人員進行初步評估與報價"
    },
    {
      number: "2",
      title: "送件確認",
      description: "約定送件時間，現場詳細檢查並確認服務項目與價格"
    },
    {
      number: "3",
      title: "專業處理",
      description: "使用專業設備與技術，細心處理每一個細節"
    },
    {
      number: "4",
      title: "完工交件",
      description: "完工後透過LINE通知，並提供保固服務說明"
    }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4" data-testid="process-title">
            服務流程
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="process-subtitle">
            專業、透明、值得信賴的服務體驗
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center" data-testid={`process-step-${index}`}>
              <div className="w-20 h-20 luxury-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white" data-testid={`process-number-${index}`}>
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid={`process-step-title-${index}`}>
                {step.title}
              </h3>
              <p className="text-muted-foreground" data-testid={`process-step-description-${index}`}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
