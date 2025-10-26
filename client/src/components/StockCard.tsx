import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BullishStrengthBadge from "./BullishStrengthBadge";
import BearishStrengthBadge from "./BearishStrengthBadge";
import VolumeAlert from "./VolumeAlert";
import OptionsVolumeIndicator from "./OptionsVolumeIndicator";
import { Star, TrendingUp, Calendar } from "lucide-react";
import { useState } from "react";

type BullishStrength = "Strong Buy" | "Moderate Buy" | "Weak Buy" | "Neutral";
type BearishStrength = "Strong Sell" | "Moderate Sell" | "Weak Sell" | "Neutral";

interface StockCardProps {
  symbol: string;
  companyName: string;
  currentPrice: number;
  priceChange: number;
  percentChange: number;
  volume: number;
  avgVolume: number;
  bullishStrength?: BullishStrength;
  bullishScore?: number;
  bearishStrength?: BearishStrength;
  bearishScore?: number;
  earningsDate?: string;
  expectedBeat?: boolean;
  optionsData?: {
    callVolume: number;
    putVolume: number;
    callPutRatio: number;
    unusualActivity: boolean;
    volumeVsAvg: number;
    dominantSentiment: "Bullish Calls" | "Bearish Puts" | "Neutral";
  };
  onViewDetails?: () => void;
}

export default function StockCard({
  symbol,
  companyName,
  currentPrice,
  priceChange,
  percentChange,
  volume,
  avgVolume,
  bullishStrength,
  bullishScore,
  bearishStrength,
  bearishScore,
  earningsDate,
  expectedBeat,
  optionsData,
  onViewDetails
}: StockCardProps) {
  const [isWatchlisted, setIsWatchlisted] = useState(false);
  const isPositive = percentChange > 0;
  const volumeChange = ((volume - avgVolume) / avgVolume) * 100;

  const sparklineData = Array.from({ length: 20 }, (_, i) => 
    40 + Math.sin(i / 3) * 20 + Math.random() * 10
  );

  return (
    <Card className="p-4 hover-elevate">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold tracking-tight">{symbol}</h3>
            {bullishStrength && bullishScore !== undefined && (
              <BullishStrengthBadge strength={bullishStrength} score={bullishScore} />
            )}
            {bearishStrength && bearishScore !== undefined && (
              <BearishStrengthBadge strength={bearishStrength} score={bearishScore} />
            )}
          </div>
          <div className="text-sm text-muted-foreground truncate">{companyName}</div>
          {earningsDate && (
            <div className="flex items-center gap-2 mt-2">
              <Badge variant={expectedBeat ? "default" : "secondary"} className="gap-1 text-xs">
                <Calendar className="w-3 h-3" />
                <span>Earnings: {earningsDate}</span>
              </Badge>
              {expectedBeat !== undefined && (
                <Badge variant="outline" className="text-xs">
                  {expectedBeat ? "Expected Beat" : "Expected Meet"}
                </Badge>
              )}
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsWatchlisted(!isWatchlisted)}
          data-testid={`button-watchlist-${symbol}`}
        >
          <Star className={`w-4 h-4 ${isWatchlisted ? 'fill-primary text-primary' : ''}`} />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-2xl font-mono font-bold mb-1">
            ${currentPrice.toFixed(2)}
          </div>
          <div className={`text-sm font-mono font-semibold ${isPositive ? 'text-primary' : 'text-destructive'}`}>
            {isPositive ? '+' : ''}{priceChange.toFixed(2)} ({isPositive ? '+' : ''}{percentChange.toFixed(2)}%)
          </div>
        </div>
        
        <div className="flex items-end justify-end">
          <svg viewBox="0 0 100 60" className="w-full h-12 max-w-[120px]">
            <path
              d={sparklineData.map((y, i) => 
                `${i === 0 ? 'M' : 'L'} ${(i / (sparklineData.length - 1)) * 100},${y}`
              ).join(' ')}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
        <VolumeAlert 
          currentVolume={volume}
          averageVolume={avgVolume}
          percentChange={volumeChange}
          compact
        />
        {optionsData && (
          <OptionsVolumeIndicator 
            {...optionsData}
            compact
          />
        )}
      </div>

      <div className="flex gap-2">
        <Button 
          variant="default" 
          className="flex-1"
          onClick={onViewDetails}
          data-testid={`button-view-details-${symbol}`}
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          View Details
        </Button>
      </div>
    </Card>
  );
}
