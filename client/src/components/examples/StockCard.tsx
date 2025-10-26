import StockCard from "../StockCard";

export default function StockCardExample() {
  return (
    <div className="max-w-md">
      <StockCard 
        symbol="AAPL"
        companyName="Apple Inc."
        currentPrice={152.34}
        priceChange={5.23}
        percentChange={3.55}
        volume={15420000}
        avgVolume={8500000}
        bullishStrength="Strong Buy"
        bullishScore={92}
        onViewDetails={() => console.log("View details clicked")}
      />
    </div>
  );
}
