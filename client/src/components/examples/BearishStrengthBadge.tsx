import BearishStrengthBadge from "../BearishStrengthBadge";

export default function BearishStrengthBadgeExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <BearishStrengthBadge strength="Strong Sell" score={88} />
      <BearishStrengthBadge strength="Moderate Sell" score={65} />
      <BearishStrengthBadge strength="Weak Sell" score={48} />
      <BearishStrengthBadge strength="Neutral" score={35} />
    </div>
  );
}
