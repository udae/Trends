import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

interface OptionsVolumeIndicatorProps {
  callVolume: number;
  putVolume: number;
  callPutRatio: number;
  unusualActivity: boolean;
  volumeVsAvg: number;
  dominantSentiment: "Bullish Calls" | "Bearish Puts" | "Neutral";
  compact?: boolean;
}

export default function OptionsVolumeIndicator({
  callVolume,
  putVolume,
  callPutRatio,
  unusualActivity,
  volumeVsAvg,
  dominantSentiment,
  compact = false
}: OptionsVolumeIndicatorProps) {
  const formatVolume = (vol: number) => {
    if (vol >= 1000000) return `${(vol / 1000000).toFixed(2)}M`;
    if (vol >= 1000) return `${(vol / 1000).toFixed(2)}K`;
    return vol.toLocaleString();
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        {unusualActivity && (
          <Badge variant="outline" className="gap-1 text-xs">
            <AlertCircle className="w-3 h-3" />
            <span>Unusual Options</span>
          </Badge>
        )}
        <Badge 
          variant={dominantSentiment === "Bullish Calls" ? "default" : 
                  dominantSentiment === "Bearish Puts" ? "destructive" : "secondary"}
          className="gap-1 text-xs"
        >
          {dominantSentiment === "Bullish Calls" && <TrendingUp className="w-3 h-3" />}
          {dominantSentiment === "Bearish Puts" && <TrendingDown className="w-3 h-3" />}
          <span>{dominantSentiment}</span>
        </Badge>
      </div>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Options Activity
          </div>
          {unusualActivity && (
            <Badge variant="default" className="gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Unusual Volume</span>
            </Badge>
          )}
        </div>
        <Badge 
          variant={dominantSentiment === "Bullish Calls" ? "default" : 
                  dominantSentiment === "Bearish Puts" ? "destructive" : "secondary"}
          className="gap-1"
        >
          {dominantSentiment === "Bullish Calls" && <TrendingUp className="w-4 h-4" />}
          {dominantSentiment === "Bearish Puts" && <TrendingDown className="w-4 h-4" />}
          <span>{dominantSentiment}</span>
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Call Volume</div>
          <div className="text-lg font-mono font-semibold text-primary">
            {formatVolume(callVolume)}
          </div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Put Volume</div>
          <div className="text-lg font-mono font-semibold text-destructive">
            {formatVolume(putVolume)}
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Call/Put Ratio</span>
          <span className="font-mono font-semibold">{callPutRatio.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Volume vs Avg</span>
          <span className={`font-mono font-semibold ${volumeVsAvg > 0 ? 'text-primary' : 'text-muted-foreground'}`}>
            {volumeVsAvg > 0 ? '+' : ''}{volumeVsAvg.toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="relative h-2 bg-muted rounded-full overflow-hidden mt-3">
        <div 
          className="absolute inset-y-0 left-0 bg-primary transition-all"
          style={{ width: `${(callVolume / (callVolume + putVolume)) * 100}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
        <span>Calls</span>
        <span>Puts</span>
      </div>
    </Card>
  );
}
