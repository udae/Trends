import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ChartDataPoint {
  date: string;
  price: number;
  volume: number;
}

interface StockChartProps {
  symbol: string;
  data: ChartDataPoint[];
  resistanceLevels?: number[];
}

export default function StockChart({ symbol, data, resistanceLevels = [] }: StockChartProps) {
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M" | "3M" | "1Y">("1M");

  const maxPrice = Math.max(...data.map(d => d.price), ...resistanceLevels);
  const minPrice = Math.min(...data.map(d => d.price));
  const priceRange = maxPrice - minPrice;
  const chartHeight = 300;

  const getY = (price: number) => {
    return chartHeight - ((price - minPrice) / priceRange) * chartHeight;
  };

  const pathData = data.map((point, idx) => {
    const x = (idx / (data.length - 1)) * 100;
    const y = getY(point.price);
    return `${idx === 0 ? 'M' : 'L'} ${x},${y}`;
  }).join(' ');

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-2xl font-bold">{symbol}</div>
          <div className="text-sm text-muted-foreground">Price Chart</div>
        </div>
        <div className="flex gap-1">
          {(["1D", "1W", "1M", "3M", "1Y"] as const).map((tf) => (
            <Button
              key={tf}
              variant={timeframe === tf ? "default" : "ghost"}
              size="sm"
              onClick={() => setTimeframe(tf)}
              data-testid={`button-timeframe-${tf}`}
            >
              {tf}
            </Button>
          ))}
        </div>
      </div>

      <div className="relative" style={{ height: chartHeight }}>
        <svg 
          viewBox={`0 0 100 ${chartHeight}`} 
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {resistanceLevels.map((level, idx) => (
            <g key={idx}>
              <line
                x1="0"
                y1={getY(level)}
                x2="100"
                y2={getY(level)}
                stroke="hsl(var(--primary))"
                strokeWidth="0.5"
                strokeDasharray="2,2"
                opacity="0.5"
              />
              <text
                x="98"
                y={getY(level) - 2}
                fill="hsl(var(--primary))"
                fontSize="3"
                textAnchor="end"
              >
                ${level.toFixed(2)}
              </text>
            </g>
          ))}
          
          <path
            d={pathData}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="0.8"
          />
          
          <path
            d={`${pathData} L 100,${chartHeight} L 0,${chartHeight} Z`}
            fill="hsl(var(--primary))"
            opacity="0.1"
          />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Open</div>
          <div className="text-sm font-mono font-semibold">${data[0]?.price.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">High</div>
          <div className="text-sm font-mono font-semibold">${maxPrice.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Low</div>
          <div className="text-sm font-mono font-semibold">${minPrice.toFixed(2)}</div>
        </div>
      </div>
    </Card>
  );
}
