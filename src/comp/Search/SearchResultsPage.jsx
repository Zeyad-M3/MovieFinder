import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SearchResults from "./SearchResults.jsx";
import { tmdbFetch } from "./../../Api/Tmdb.js";
import Pagination from "./PaginationPage.jsx";

function SearchResultsPage() {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      const data = await tmdbFetch(
        `/search/movie?query=${encodeURIComponent(query)}&page=${currentPage}`
      );
      setResults(data.results || []);
      setTotalPages(data.total_pages || 1);
    };

    fetchData();
  }, [query, currentPage]);

  return (
    <div className="page-content">
      <SearchResults query={query} results={results} />
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default SearchResultsPage;
