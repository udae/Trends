import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import StockChart from "./StockChart";
import VolumeAlert from "./VolumeAlert";
import OptionsVolumeIndicator from "./OptionsVolumeIndicator";
import EarningsEstimate from "./EarningsEstimate";
import ResistanceLevel from "./ResistanceLevel";
import PricePrediction from "./PricePrediction";
import BullishStrengthBadge from "./BullishStrengthBadge";

type BullishStrength = "Strong Buy" | "Moderate Buy" | "Weak Buy" | "Neutral";

interface StockDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  symbol: string;
  companyName: string;
  currentPrice: number;
  priceChange: number;
  percentChange: number;
  bullishStrength: BullishStrength;
  bullishScore: number;
}

export default function StockDetailModal({
  isOpen,
  onClose,
  symbol,
  companyName,
  currentPrice,
  priceChange,
  percentChange,
  bullishStrength,
  bullishScore
}: StockDetailModalProps) {
  const isPositive = percentChange > 0;

  const mockChartData = Array.from({ length: 30 }, (_, i) => ({
    date: `2025-${Math.floor(i / 30) + 1}-${(i % 30) + 1}`,
    price: currentPrice - 10 + Math.sin(i / 5) * 8 + Math.random() * 4,
    volume: 10000000 + Math.random() * 5000000
  }));

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle className="text-3xl font-bold mb-2">{symbol}</DialogTitle>
              <div className="text-muted-foreground mb-3">{companyName}</div>
              <div className="flex items-center gap-3">
                <div className="text-3xl font-mono font-bold">
                  ${currentPrice.toFixed(2)}
                </div>
                <div className={`text-xl font-mono font-semibold ${isPositive ? 'text-primary' : 'text-destructive'}`}>
                  {isPositive ? '+' : ''}{priceChange.toFixed(2)} ({isPositive ? '+' : ''}{percentChange.toFixed(2)}%)
                </div>
                <BullishStrengthBadge strength={bullishStrength} score={bullishScore} />
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 space-y-6">
            <StockChart 
              symbol={symbol}
              data={mockChartData}
              resistanceLevels={[currentPrice + 5, currentPrice + 10, currentPrice + 15]}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <PricePrediction 
                timeframe="1 Week"
                targetPrice={currentPrice + 6.16}
                currentPrice={currentPrice}
                confidence={78}
                factors={[
                  "Strong momentum indicators",
                  "Positive earnings outlook",
                  `Breaking resistance at $${(currentPrice + 3).toFixed(2)}`
                ]}
              />
              <PricePrediction 
                timeframe="2 Weeks"
                targetPrice={currentPrice + 12.50}
                currentPrice={currentPrice}
                confidence={65}
                factors={[
                  "Bullish trend continuation",
                  "Sector strength",
                  "Volume surge patterns"
                ]}
              />
            </div>
          </div>

          <div className="space-y-4">
            <VolumeAlert 
              currentVolume={15420000}
              averageVolume={8500000}
              percentChange={81.4}
            />

            <OptionsVolumeIndicator 
              callVolume={45000}
              putVolume={25000}
              callPutRatio={1.8}
              unusualActivity={true}
              volumeVsAvg={85.4}
              dominantSentiment="Bullish Calls"
            />
            
            <EarningsEstimate 
              quarter="Q3 2025"
              expectedEPS={3.45}
              consensusEPS={3.20}
              estimateCount={24}
              earningsDate="Oct 28, 2025"
              beatOrMiss="Beat"
            />
            
            <ResistanceLevel 
              currentPrice={currentPrice}
              levels={[
                { price: currentPrice + 2.66, strength: "Moderate", distance: 1.75 },
                { price: currentPrice + 8.16, strength: "Strong", distance: 5.36 },
                { price: currentPrice + 12.66, strength: "Weak", distance: 8.31 },
              ]}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
