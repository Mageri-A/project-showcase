// A controlled input: its value comes from App's state, and typing updates that state.
export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search">
      <input
        type="search"
        placeholder="Search Projects"
        aria-label="Search projects"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
    </div>
  );
}