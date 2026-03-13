const SearchBar = ({ search, onSearch }) => {
  return (
    <div className="mb-6">
      <input
  type="text"
  placeholder="Search by author..."
  value={search}
  onChange={onSearch}
  className="w-full p-3 border rounded-lg"
/>
    </div>
  );
};

export default SearchBar;