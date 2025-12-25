import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { tmdbFetch } from "../Api/Tmdb.js";
import { Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovie() {
      try {
        setLoading(true);
        const data = await tmdbFetch(`/movie/${id}?language=en-US`);
        setMovie(data);

        const similarData = await tmdbFetch(`/movie/${id}/similar?language=en-US&page=1`);
        setSimilar(similarData.results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!movie) return <p>Movie not found</p>;

  return (
    <div className="movie-details-page">
    <div className="movie-details-container">
      <img
        src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : "/placeholder.png"}
        alt={movie.title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h1>{movie.title}</h1>
        {movie.tagline && <p className="tagline">{movie.tagline}</p>}
        <p className="overview">{movie.overview}</p>
        <ul className="movie-meta">
          <li><strong>Release Date:</strong> {movie.release_date}</li>
          <li><strong>Rating:</strong> {movie.vote_average}</li>
          <li><strong>Genres:</strong> {movie.genres.map((g) => g.name).join(", ")}</li>
        </ul>
      </div>
</div>
      {/* ================= Similar Movies ================= */}
      {similar.length > 0 && (
        <div className="similar-movies-container">
          <h2>Similar Movies</h2>
          <div className="movies-grid">
            {similar.map((m) => (
              <Link to={`/movie/${m.id}`} key={m.id} className="movie-card">
                <img
                  src={m.poster_path ? `https://image.tmdb.org/t/p/w200${m.poster_path}` : "/placeholder.png"}
                  alt={m.title}
                />
                <p className="movie-title">{m.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    
    </div>
  );
}

export default MovieDetails;
