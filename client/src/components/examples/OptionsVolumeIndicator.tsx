import OptionsVolumeIndicator from "../OptionsVolumeIndicator";

export default function OptionsVolumeIndicatorExample() {
  return (
    <div className="space-y-4 max-w-md">
      <OptionsVolumeIndicator 
        callVolume={45000}
        putVolume={25000}
        callPutRatio={1.8}
        unusualActivity={true}
        volumeVsAvg={85.4}
        dominantSentiment="Bullish Calls"
      />
      <div className="flex gap-3">
        <OptionsVolumeIndicator 
          callVolume={18000}
          putVolume={32000}
          callPutRatio={0.56}
          unusualActivity={true}
          volumeVsAvg={62.3}
          dominantSentiment="Bearish Puts"
          compact
        />
      </div>
    </div>
  );
}
