import PricePrediction from "../PricePrediction";

export default function PricePredictionExample() {
  return (
    <div className="max-w-md space-y-4">
      <PricePrediction 
        timeframe="1 Week"
        targetPrice={158.50}
        currentPrice={152.34}
        confidence={78}
        factors={[
          "Strong momentum indicators",
          "Positive earnings outlook",
          "Breaking resistance at $155"
        ]}
      />
    </div>
  );
}
