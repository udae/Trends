import SearchBar from "../SearchBar";

export default function SearchBarExample() {
  return (
    <div className="w-full max-w-2xl">
      <SearchBar onSearch={(q) => console.log("Searching for:", q)} />
    </div>
  );
}
