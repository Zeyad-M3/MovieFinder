import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

function Search() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/search/${encodeURIComponent(query)}`);
      setQuery(""); // مسح مربع البحث بعد التنقل
    }
  }

  return (
    <form className="search-container-Movies" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search for movies..."
        className="search-input-Movies"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <FaSearch className="search-icon" onClick={handleSearch} />
    </form>
  );
}

export default Search;
