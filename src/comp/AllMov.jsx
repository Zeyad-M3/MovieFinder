import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { tmdbFetch } from "./../Api/Tmdb.js";
import Pagination from "./Search/PaginationPage.jsx";

function AllMov() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        const data = await tmdbFetch(
          `/movie/popular?language=en-US&page=${currentPage}`
        );
        setMovies(data.results);
        setTotalPages(data.total_pages > 500 ? 500 : data.total_pages);
      } catch (err) {
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [currentPage]);

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="all-movies-container">
      <h2>All Movies</h2>

      <div className="movies-grid">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-card">
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                  : "/placeholder.png"
              }
              alt={movie.title}
            />
            <p>{movie.title}</p>
          </Link>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </div>
  );
}

export default AllMov;
