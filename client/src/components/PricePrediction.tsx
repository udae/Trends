import { Card } from "@/components/ui/card";
import { TrendingUp, Calendar } from "lucide-react";

interface PricePredictionProps {
  timeframe: string;
  targetPrice: number;
  currentPrice: number;
  confidence: number;
  factors: string[];
}

export default function PricePrediction({
  timeframe,
  targetPrice,
  currentPrice,
  confidence,
  factors
}: PricePredictionProps) {
  const percentChange = ((targetPrice - currentPrice) / currentPrice) * 100;
  const isPositive = percentChange > 0;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            {timeframe} Forecast
          </div>
        </div>
        <TrendingUp className={`w-5 h-5 ${isPositive ? 'text-primary' : 'text-destructive'}`} />
      </div>

      <div className="mb-4">
        <div className="text-3xl font-mono font-bold mb-1">
          ${targetPrice.toFixed(2)}
        </div>
        <div className={`text-lg font-mono font-semibold ${isPositive ? 'text-primary' : 'text-destructive'}`}>
          {isPositive ? '+' : ''}{percentChange.toFixed(2)}%
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Confidence</span>
          <span>{confidence}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all"
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      {factors.length > 0 && (
        <div className="pt-3 border-t">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
            Key Factors
          </div>
          <ul className="space-y-1">
            {factors.map((factor, idx) => (
              <li key={idx} className="text-sm flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
