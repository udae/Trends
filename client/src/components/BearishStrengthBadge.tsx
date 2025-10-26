import { Badge } from "@/components/ui/badge";
import { TrendingDown } from "lucide-react";

type BearishStrength = "Strong Sell" | "Moderate Sell" | "Weak Sell" | "Neutral";

interface BearishStrengthBadgeProps {
  strength: BearishStrength;
  score?: number;
}

export default function BearishStrengthBadge({ strength, score }: BearishStrengthBadgeProps) {
  const getVariant = () => {
    switch (strength) {
      case "Strong Sell":
        return "destructive";
      case "Moderate Sell":
        return "secondary";
      case "Weak Sell":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <Badge variant={getVariant()} className="gap-1">
      {strength === "Strong Sell" && <TrendingDown className="w-3 h-3" />}
      <span>{strength}</span>
      {score !== undefined && <span className="text-xs opacity-80">({score}%)</span>}
    </Badge>
  );
}
