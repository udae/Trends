import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";

interface MarketMetric {
  label: string;
  value: string;
  change: number;
  icon: typeof TrendingUp;
}

export default function MarketSummary() {
  const metrics: MarketMetric[] = [
    { label: "S&P 500", value: "4,567.89", change: 1.24, icon: TrendingUp },
    { label: "Nasdaq", value: "14,234.56", change: 2.15, icon: TrendingUp },
    { label: "Dow Jones", value: "34,567.12", change: -0.45, icon: TrendingDown },
    { label: "Bullish Stocks", value: "342", change: 5.2, icon: Activity },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metrics.map((metric, idx) => {
        const Icon = metric.icon;
        const isPositive = metric.change > 0;
        
        return (
          <Card key={idx} className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                {metric.label}
              </div>
              <Icon className={`w-4 h-4 ${isPositive ? 'text-primary' : 'text-destructive'}`} />
            </div>
            <div className="text-xl font-mono font-bold mb-1">
              {metric.value}
            </div>
            <div className={`text-sm font-mono font-semibold ${isPositive ? 'text-primary' : 'text-destructive'}`}>
              {isPositive ? '+' : ''}{metric.change.toFixed(2)}%
            </div>
          </Card>
        );
      })}
    </div>
  );
}
