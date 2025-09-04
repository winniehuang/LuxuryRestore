import { Button } from "@/components/ui/button";

export default function FloatingLineButton() {
  const handleLineContact = () => {
    // Create direct LINE contact flow
    const message = encodeURIComponent("您好！我需要精品皮革護理服務的諮詢。");
    window.open(`https://line.me/R/msg/text/?${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleLineContact}
        className="line-button text-white w-14 h-14 rounded-full shadow-lg hover-lift flex items-center justify-center"
        data-testid="floating-line-button"
      >
        <span className="text-xl">🟢</span>
      </Button>
    </div>
  );
}
