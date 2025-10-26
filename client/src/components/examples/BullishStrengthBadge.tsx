import BullishStrengthBadge from "../BullishStrengthBadge";

export default function BullishStrengthBadgeExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <BullishStrengthBadge strength="Strong Buy" score={92} />
      <BullishStrengthBadge strength="Moderate Buy" score={68} />
      <BullishStrengthBadge strength="Weak Buy" score={45} />
      <BullishStrengthBadge strength="Neutral" score={30} />
    </div>
  );
}
