function SearchBar({ value, onChange, placeholder = "Search books..." }) {
  return (
    <div className="input-group shadow-sm rounded">
      <span className="input-group-text bg-white border-end-0">
        <i className="bi bi-search"></i>
      </span>
      <input
        type="search"
        className="form-control border-start-0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchBar;
