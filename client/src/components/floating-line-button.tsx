import { Button } from "@/components/ui/button";

export default function FloatingLineButton() {
  const handleLineContact = () => {
    // In a real implementation, this would open LINE app or redirect to LINE official account
    alert("即將開啟 LINE 官方帳號進行諮詢");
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
