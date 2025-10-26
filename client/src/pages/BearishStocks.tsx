import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import SearchBar from "@/components/SearchBar";
import ThemeToggle from "@/components/ThemeToggle";
import MarketSummary from "@/components/MarketSummary";
import StockCard from "@/components/StockCard";
import StockDetailModal from "@/components/StockDetailModal";
import { TrendingDown, Filter, TrendingUp } from "lucide-react";
import { Link } from "wouter";

interface BearishStock {
  quote: {
    symbol: string;
    companyName: string;
    currentPrice: number;
    priceChange: number;
    percentChange: number;
    volume: number;
    avgVolume: number;
  };
  bearishAnalysis: {
    bearishScore: number;
    bearishStrength: "Strong Sell" | "Moderate Sell" | "Weak Sell" | "Neutral";
  };
  options?: {
    callVolume: number;
    putVolume: number;
    callPutRatio: number;
    unusualActivity: boolean;
    volumeVsAvg: number;
    dominantSentiment: "Bullish Calls" | "Bearish Puts" | "Neutral";
  };
  earnings?: {
    earningsDate: string;
    expectedBeatOrMiss: "Beat" | "Miss" | "Meet";
  };
}

export default function BearishStocks() {
  const [selectedStock, setSelectedStock] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: bearishStocks = [], isLoading } = useQuery<BearishStock[]>({
    queryKey: ["/api/stocks/bearish"],
  });

  const filteredStocks = bearishStocks.filter(stock => 
    stock.quote.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.quote.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back-bullish">
                <TrendingUp className="w-5 h-5 text-primary" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-6 h-6 text-destructive" />
              <h1 className="text-xl font-bold">Bearish Stocks</h1>
            </div>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Top Bearish Stocks</h2>
          <p className="text-muted-foreground">
            Stocks showing strong bearish indicators and downward momentum
          </p>
        </div>

        <MarketSummary />

        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold mb-1">Bearish Analysis</h3>
            <p className="text-sm text-muted-foreground">
              {filteredStocks.length} stocks with strong bearish signals
            </p>
          </div>
          <Button variant="outline" className="gap-2" data-testid="button-filters">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-card rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStocks.map((stock) => (
              <StockCard 
                key={stock.quote.symbol}
                symbol={stock.quote.symbol}
                companyName={stock.quote.companyName}
                currentPrice={stock.quote.currentPrice}
                priceChange={stock.quote.priceChange}
                percentChange={stock.quote.percentChange}
                volume={stock.quote.volume}
                avgVolume={stock.quote.avgVolume}
                bearishStrength={stock.bearishAnalysis.bearishStrength}
                bearishScore={stock.bearishAnalysis.bearishScore}
                earningsDate={stock.earnings?.earningsDate}
                expectedBeat={stock.earnings?.expectedBeatOrMiss === "Beat"}
                optionsData={stock.options}
                onViewDetails={() => setSelectedStock(stock)}
              />
            ))}
          </div>
        )}

        {!isLoading && filteredStocks.length === 0 && (
          <div className="text-center py-12">
            <TrendingDown className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No bearish stocks found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {selectedStock && (
        <StockDetailModal 
          isOpen={!!selectedStock}
          onClose={() => setSelectedStock(null)}
          symbol={selectedStock.quote.symbol}
          companyName={selectedStock.quote.companyName}
          currentPrice={selectedStock.quote.currentPrice}
          priceChange={selectedStock.quote.priceChange}
          percentChange={selectedStock.quote.percentChange}
          bullishStrength={selectedStock.bearishAnalysis.bearishStrength}
          bullishScore={selectedStock.bearishAnalysis.bearishScore}
        />
      )}
    </div>
  );
}
