import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResistanceLevelData {
  price: number;
  strength: "Strong" | "Moderate" | "Weak";
  distance: number;
}

interface ResistanceLevelProps {
  currentPrice: number;
  levels: ResistanceLevelData[];
}

export default function ResistanceLevel({ currentPrice, levels }: ResistanceLevelProps) {
  return (
    <Card className="p-4">
      <div className="mb-4">
        <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-1">
          Resistance Levels
        </div>
        <div className="text-lg font-mono font-semibold">
          Current: ${currentPrice.toFixed(2)}
        </div>
      </div>

      <div className="space-y-2">
        {levels.map((level, idx) => (
          <div key={idx} className="flex items-center justify-between gap-3 p-2 rounded-md hover-elevate">
            <div className="flex items-center gap-3 flex-1">
              <div className="text-lg font-mono font-semibold min-w-[80px]">
                ${level.price.toFixed(2)}
              </div>
              <Badge 
                variant={level.strength === "Strong" ? "default" : 
                        level.strength === "Moderate" ? "secondary" : "outline"}
                className="text-xs"
              >
                {level.strength}
              </Badge>
            </div>
            <div className="text-right">
              <div className={`text-sm font-mono font-medium ${level.distance > 0 ? 'text-primary' : 'text-muted-foreground'}`}>
                {level.distance > 0 ? '+' : ''}{level.distance.toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
