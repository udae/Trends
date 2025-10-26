import VolumeAlert from "../VolumeAlert";

export default function VolumeAlertExample() {
  return (
    <div className="space-y-4 max-w-md">
      <VolumeAlert 
        currentVolume={15420000} 
        averageVolume={8500000} 
        percentChange={81.4} 
      />
      <div className="flex gap-3">
        <VolumeAlert 
          currentVolume={25000000} 
          averageVolume={12000000} 
          percentChange={108.3} 
          compact 
        />
      </div>
    </div>
  );
}
