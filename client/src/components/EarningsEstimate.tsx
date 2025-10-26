import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Calendar } from "lucide-react";

interface EarningsEstimateProps {
  quarter: string;
  expectedEPS: number;
  consensusEPS: number;
  estimateCount: number;
  earningsDate: string;
  beatOrMiss: "Beat" | "Miss" | "Meet";
}

export default function EarningsEstimate({
  quarter,
  expectedEPS,
  consensusEPS,
  estimateCount,
  earningsDate,
  beatOrMiss
}: EarningsEstimateProps) {
  const difference = expectedEPS - consensusEPS;
  const percentDiff = ((difference / consensusEPS) * 100);

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Earnings Estimate
          </div>
          <div className="text-lg font-semibold mt-1">{quarter}</div>
        </div>
        <Badge 
          variant={beatOrMiss === "Beat" ? "default" : beatOrMiss === "Miss" ? "destructive" : "secondary"}
          className="gap-1"
        >
          {beatOrMiss === "Beat" ? <TrendingUp className="w-3 h-3" /> : 
           beatOrMiss === "Miss" ? <TrendingDown className="w-3 h-3" /> : null}
          <span>Expected {beatOrMiss}</span>
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Expected EPS</div>
          <div className="text-xl font-mono font-semibold">${expectedEPS.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Consensus</div>
          <div className="text-xl font-mono font-semibold">${consensusEPS.toFixed(2)}</div>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Difference</span>
          <span className={`font-mono font-semibold ${difference > 0 ? 'text-primary' : 'text-destructive'}`}>
            {difference > 0 ? '+' : ''}${difference.toFixed(2)} ({percentDiff > 0 ? '+' : ''}{percentDiff.toFixed(1)}%)
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Analyst Estimates</span>
          <span className="font-medium">{estimateCount}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>Earnings Date</span>
          </div>
          <span className="font-medium">{earningsDate}</span>
        </div>
      </div>
    </Card>
  );
}
