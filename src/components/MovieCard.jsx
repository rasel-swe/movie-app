import React from "react";
import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContexts";

const MovieCard = ({ movie }) => {
  const { addFavorite, removeFavorite, isFavorite } = useMovieContext();

  const isFav = isFavorite(movie.id);

  const handleFavorite = (e) => {
    e.preventDefault();
    isFav ? removeFavorite(movie.id) : addFavorite(movie);
  };

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/400x600?text=No+Image";

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={posterUrl} alt={movie.title} loading="lazy" />

        {/* Rating Badge */}
        {movie.vote_average && (
          <span className="rating-badge">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
        )}

        <div className="movie-overlay">
          <button
            className={`favorite-btn ${isFav ? "active" : ""}`}
            onClick={handleFavorite}
            aria-label="Toggle Favorite"
          >
            ♥
          </button>
        </div>
      </div>

      <div className="movie-info">
        <h3 title={movie.title}>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0] || "N/A"}</p>
      </div>
    </div>
  );
};

export default MovieCard;
