import ResistanceLevel from "../ResistanceLevel";

export default function ResistanceLevelExample() {
  return (
    <div className="max-w-md">
      <ResistanceLevel 
        currentPrice={152.34}
        levels={[
          { price: 155.00, strength: "Moderate", distance: 1.75 },
          { price: 160.50, strength: "Strong", distance: 5.36 },
          { price: 165.00, strength: "Weak", distance: 8.31 },
        ]}
      />
    </div>
  );
}
