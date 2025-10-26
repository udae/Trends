import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

type BullishStrength = "Strong Buy" | "Moderate Buy" | "Weak Buy" | "Neutral";

interface BullishStrengthBadgeProps {
  strength: BullishStrength;
  score?: number;
}

export default function BullishStrengthBadge({ strength, score }: BullishStrengthBadgeProps) {
  const getVariant = () => {
    switch (strength) {
      case "Strong Buy":
        return "default";
      case "Moderate Buy":
        return "secondary";
      case "Weak Buy":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <Badge variant={getVariant()} className="gap-1">
      {strength === "Strong Buy" && <TrendingUp className="w-3 h-3" />}
      <span>{strength}</span>
      {score !== undefined && <span className="text-xs opacity-80">({score}%)</span>}
    </Badge>
  );
}
