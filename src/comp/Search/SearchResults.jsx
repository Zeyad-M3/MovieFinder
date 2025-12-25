import { Link } from "react-router-dom";

function SearchResults({ query, results = [] }) {
  return (
    <div className="search-results-container">
      {/* عنوان البحث */}
      <h2 className="search-results-title">
        Search results for: {query}
      </h2>

      {/* شبكة النتائج */}
      <div className="search-results-grid">
        {results.length > 0 ? (
          results.map((movie) => (
            <Link
              to={`/movie/${movie.id}`}
              key={movie.id}
              className="search-result-item"
            >
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                    : "/placeholder.png"
                }
                alt={movie.title}
              />
              <p className="search-result-title">{movie.title}</p>
            </Link>
          ))
        ) : (
          <p>No results found.</p>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
