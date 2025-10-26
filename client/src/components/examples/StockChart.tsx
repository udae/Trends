import StockChart from "../StockChart";

export default function StockChartExample() {
  const mockData = Array.from({ length: 30 }, (_, i) => ({
    date: `2025-${Math.floor(i / 30) + 1}-${(i % 30) + 1}`,
    price: 150 + Math.sin(i / 5) * 10 + Math.random() * 5,
    volume: 10000000 + Math.random() * 5000000
  }));

  return (
    <div className="max-w-4xl">
      <StockChart 
        symbol="AAPL"
        data={mockData}
        resistanceLevels={[155, 160, 165]}
      />
    </div>
  );
}
