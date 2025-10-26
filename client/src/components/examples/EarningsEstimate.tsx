import EarningsEstimate from "../EarningsEstimate";

export default function EarningsEstimateExample() {
  return (
    <div className="max-w-md">
      <EarningsEstimate 
        quarter="Q3 2025"
        expectedEPS={3.45}
        consensusEPS={3.20}
        estimateCount={24}
        earningsDate="Oct 28, 2025"
        beatOrMiss="Beat"
      />
    </div>
  );
}
