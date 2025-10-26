import { useState } from "react";
import { Button } from "@/components/ui/button";
import SearchBar from "@/components/SearchBar";
import ThemeToggle from "@/components/ThemeToggle";
import MarketSummary from "@/components/MarketSummary";
import StockCard from "@/components/StockCard";
import StockDetailModal from "@/components/StockDetailModal";
import { TrendingUp, Filter } from "lucide-react";

type BullishStrength = "Strong Buy" | "Moderate Buy" | "Weak Buy" | "Neutral";

interface Stock {
  symbol: string;
  companyName: string;
  currentPrice: number;
  priceChange: number;
  percentChange: number;
  volume: number;
  avgVolume: number;
  bullishStrength: BullishStrength;
  bullishScore: number;
}

export default function Dashboard() {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const mockStocks: Stock[] = [
    {
      symbol: "AAPL",
      companyName: "Apple Inc.",
      currentPrice: 152.34,
      priceChange: 5.23,
      percentChange: 3.55,
      volume: 15420000,
      avgVolume: 8500000,
      bullishStrength: "Strong Buy",
      bullishScore: 92
    },
    {
      symbol: "NVDA",
      companyName: "NVIDIA Corporation",
      currentPrice: 485.67,
      priceChange: 18.45,
      percentChange: 3.95,
      volume: 28500000,
      avgVolume: 15000000,
      bullishStrength: "Strong Buy",
      bullishScore: 88
    },
    {
      symbol: "MSFT",
      companyName: "Microsoft Corporation",
      currentPrice: 378.90,
      priceChange: 6.78,
      percentChange: 1.82,
      volume: 12300000,
      avgVolume: 11000000,
      bullishStrength: "Moderate Buy",
      bullishScore: 75
    },
    {
      symbol: "TSLA",
      companyName: "Tesla, Inc.",
      currentPrice: 245.12,
      priceChange: 8.34,
      percentChange: 3.52,
      volume: 35600000,
      avgVolume: 22000000,
      bullishStrength: "Strong Buy",
      bullishScore: 85
    },
    {
      symbol: "GOOGL",
      companyName: "Alphabet Inc.",
      currentPrice: 138.45,
      priceChange: 2.15,
      percentChange: 1.58,
      volume: 9800000,
      avgVolume: 8200000,
      bullishStrength: "Moderate Buy",
      bullishScore: 68
    },
    {
      symbol: "AMD",
      companyName: "Advanced Micro Devices, Inc.",
      currentPrice: 142.78,
      priceChange: 5.92,
      percentChange: 4.33,
      volume: 18900000,
      avgVolume: 12500000,
      bullishStrength: "Strong Buy",
      bullishScore: 82
    }
  ];

  const filteredStocks = mockStocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold">StockTrends</h1>
          </div>
          
          <SearchBar 
            onSearch={setSearchQuery} 
            placeholder="Search stocks..."
          />
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Market Overview</h2>
          <p className="text-muted-foreground">
            Real-time bullish stock analysis with earnings estimates and price predictions
          </p>
        </div>

        <MarketSummary />

        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold mb-1">Top Bullish Stocks</h3>
            <p className="text-sm text-muted-foreground">
              {filteredStocks.length} stocks with strong bullish indicators
            </p>
          </div>
          <Button variant="outline" className="gap-2" data-testid="button-filters">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStocks.map((stock) => (
            <StockCard 
              key={stock.symbol}
              {...stock}
              onViewDetails={() => setSelectedStock(stock)}
            />
          ))}
        </div>
      </main>

      {selectedStock && (
        <StockDetailModal 
          isOpen={!!selectedStock}
          onClose={() => setSelectedStock(null)}
          {...selectedStock}
        />
      )}
    </div>
  );
}
