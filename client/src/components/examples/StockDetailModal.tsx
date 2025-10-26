import { useState } from "react";
import { Button } from "@/components/ui/button";
import StockDetailModal from "../StockDetailModal";

export default function StockDetailModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Stock Details</Button>
      <StockDetailModal 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        symbol="AAPL"
        companyName="Apple Inc."
        currentPrice={152.34}
        priceChange={5.23}
        percentChange={3.55}
        bullishStrength="Strong Buy"
        bullishScore={92}
      />
    </div>
  );
}
