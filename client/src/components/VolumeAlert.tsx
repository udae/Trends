import { Badge } from "@/components/ui/badge";
import { AlertCircle, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

interface VolumeAlertProps {
  currentVolume: number;
  averageVolume: number;
  percentChange: number;
  compact?: boolean;
}

export default function VolumeAlert({ 
  currentVolume, 
  averageVolume, 
  percentChange,
  compact = false 
}: VolumeAlertProps) {
  const isUnusual = Math.abs(percentChange) > 50;
  
  const formatVolume = (vol: number) => {
    if (vol >= 1000000) return `${(vol / 1000000).toFixed(2)}M`;
    if (vol >= 1000) return `${(vol / 1000).toFixed(2)}K`;
    return vol.toLocaleString();
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        {isUnusual && (
          <Badge variant="outline" className="gap-1 text-xs">
            <AlertCircle className="w-3 h-3" />
            <span>+{percentChange.toFixed(0)}% Vol</span>
          </Badge>
        )}
        <span className="text-xs font-mono text-muted-foreground">
          {formatVolume(currentVolume)}
        </span>
      </div>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Volume Analysis
          </div>
          {isUnusual && (
            <Badge variant="default" className="gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Unusual Activity</span>
            </Badge>
          )}
        </div>
        <TrendingUp className="w-5 h-5 text-primary" />
      </div>
      
      <div className="space-y-3">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Current Volume</div>
          <div className="text-2xl font-mono font-semibold">{formatVolume(currentVolume)}</div>
        </div>
        
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs text-muted-foreground mb-1">Avg Volume</div>
            <div className="text-lg font-mono">{formatVolume(averageVolume)}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground mb-1">Change</div>
            <div className={`text-lg font-mono font-semibold ${percentChange > 0 ? 'text-primary' : 'text-destructive'}`}>
              {percentChange > 0 ? '+' : ''}{percentChange.toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="relative h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="absolute inset-y-0 left-0 bg-primary transition-all"
            style={{ width: `${Math.min(100, (currentVolume / averageVolume) * 50)}%` }}
          />
        </div>
      </div>
    </Card>
  );
}
