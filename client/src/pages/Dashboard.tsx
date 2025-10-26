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
  earningsDate: string;
  expectedBeat: boolean;
}

export default function Dashboard() {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // TODO: Remove mock data - replace with real API data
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
      bullishScore: 92,
      earningsDate: "Oct 28",
      expectedBeat: true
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
      bullishScore: 88,
      earningsDate: "Oct 29",
      expectedBeat: true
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
      bullishScore: 75,
      earningsDate: "Oct 30",
      expectedBeat: false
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
      bullishScore: 85,
      earningsDate: "Oct 31",
      expectedBeat: true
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
      bullishScore: 68,
      earningsDate: "Nov 1",
      expectedBeat: false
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
      bullishScore: 82,
      earningsDate: "Nov 1",
      expectedBeat: true
    },
    {
      symbol: "META",
      companyName: "Meta Platforms, Inc.",
      currentPrice: 325.45,
      priceChange: 12.34,
      percentChange: 3.94,
      volume: 21500000,
      avgVolume: 14200000,
      bullishStrength: "Strong Buy",
      bullishScore: 89,
      earningsDate: "Nov 4",
      expectedBeat: true
    },
    {
      symbol: "AMZN",
      companyName: "Amazon.com, Inc.",
      currentPrice: 142.67,
      priceChange: 4.12,
      percentChange: 2.98,
      volume: 18700000,
      avgVolume: 13500000,
      bullishStrength: "Strong Buy",
      bullishScore: 84,
      earningsDate: "Nov 4",
      expectedBeat: true
    },
    {
      symbol: "NFLX",
      companyName: "Netflix, Inc.",
      currentPrice: 456.23,
      priceChange: 15.67,
      percentChange: 3.56,
      volume: 8900000,
      avgVolume: 5200000,
      bullishStrength: "Strong Buy",
      bullishScore: 91,
      earningsDate: "Nov 5",
      expectedBeat: true
    },
    {
      symbol: "COIN",
      companyName: "Coinbase Global, Inc.",
      currentPrice: 178.90,
      priceChange: 7.45,
      percentChange: 4.34,
      volume: 12400000,
      avgVolume: 7800000,
      bullishStrength: "Strong Buy",
      bullishScore: 86,
      earningsDate: "Nov 5",
      expectedBeat: true
    },
    {
      symbol: "SHOP",
      companyName: "Shopify Inc.",
      currentPrice: 68.34,
      priceChange: 2.89,
      percentChange: 4.42,
      volume: 9200000,
      avgVolume: 6100000,
      bullishStrength: "Strong Buy",
      bullishScore: 83,
      earningsDate: "Nov 6",
      expectedBeat: true
    },
    {
      symbol: "SQ",
      companyName: "Block, Inc.",
      currentPrice: 72.45,
      priceChange: 3.12,
      percentChange: 4.5,
      volume: 11300000,
      avgVolume: 7900000,
      bullishStrength: "Moderate Buy",
      bullishScore: 77,
      earningsDate: "Nov 6",
      expectedBeat: false
    },
    {
      symbol: "SNAP",
      companyName: "Snap Inc.",
      currentPrice: 12.78,
      priceChange: 0.56,
      percentChange: 4.58,
      volume: 28900000,
      avgVolume: 18500000,
      bullishStrength: "Moderate Buy",
      bullishScore: 72,
      earningsDate: "Nov 7",
      expectedBeat: false
    },
    {
      symbol: "UBER",
      companyName: "Uber Technologies, Inc.",
      currentPrice: 64.23,
      priceChange: 2.34,
      percentChange: 3.78,
      volume: 16700000,
      avgVolume: 12300000,
      bullishStrength: "Strong Buy",
      bullishScore: 81,
      earningsDate: "Nov 7",
      expectedBeat: true
    },
    {
      symbol: "PLTR",
      companyName: "Palantir Technologies Inc.",
      currentPrice: 18.45,
      priceChange: 0.89,
      percentChange: 5.07,
      volume: 45600000,
      avgVolume: 28900000,
      bullishStrength: "Strong Buy",
      bullishScore: 87,
      earningsDate: "Nov 8",
      expectedBeat: true
    },
    {
      symbol: "ROKU",
      companyName: "Roku, Inc.",
      currentPrice: 78.90,
      priceChange: 3.45,
      percentChange: 4.57,
      volume: 7800000,
      avgVolume: 4900000,
      bullishStrength: "Moderate Buy",
      bullishScore: 74,
      earningsDate: "Nov 8",
      expectedBeat: false
    },
    {
      symbol: "SNOW",
      companyName: "Snowflake Inc.",
      currentPrice: 156.34,
      priceChange: 6.78,
      percentChange: 4.53,
      volume: 6700000,
      avgVolume: 4200000,
      bullishStrength: "Strong Buy",
      bullishScore: 85,
      earningsDate: "Nov 1",
      expectedBeat: true
    },
    {
      symbol: "DKNG",
      companyName: "DraftKings Inc.",
      currentPrice: 34.56,
      priceChange: 1.45,
      percentChange: 4.38,
      volume: 14500000,
      avgVolume: 9800000,
      bullishStrength: "Moderate Buy",
      bullishScore: 76,
      earningsDate: "Nov 4",
      expectedBeat: false
    },
    {
      symbol: "SPOT",
      companyName: "Spotify Technology S.A.",
      currentPrice: 198.45,
      priceChange: 8.23,
      percentChange: 4.33,
      volume: 5600000,
      avgVolume: 3800000,
      bullishStrength: "Strong Buy",
      bullishScore: 82,
      earningsDate: "Nov 5",
      expectedBeat: true
    },
    {
      symbol: "ZM",
      companyName: "Zoom Video Communications, Inc.",
      currentPrice: 68.78,
      priceChange: 2.67,
      percentChange: 4.04,
      volume: 8900000,
      avgVolume: 6200000,
      bullishStrength: "Moderate Buy",
      bullishScore: 73,
      earningsDate: "Nov 7",
      expectedBeat: false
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
            <h3 className="text-2xl font-semibold mb-1">Stocks with Earnings This Week & Next</h3>
            <p className="text-sm text-muted-foreground">
              {filteredStocks.length} stocks reporting earnings Oct 28 - Nov 8, 2025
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
