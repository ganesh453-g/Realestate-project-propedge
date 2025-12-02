import "./SearchBar.css";

export default function SearchBar() {
  return (
    <div className="searchbar-container">
      <input type="text" placeholder="City, Address, or ZIP" />
      <input type="text" placeholder="Property Type" />
      <button>Search</button>
    </div>
  );
}
