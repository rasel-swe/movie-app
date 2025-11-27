import React from "react";
import "../css/Favorite.css";
import { useMovieContext } from "../contexts/MovieContexts";
import MovieCard from "../components/MovieCard";

const Favorite = () => {
  const { favorites } = useMovieContext();

  return (
    <div className="favorites-container">
      {favorites.length > 0 ? (
        <div className="favorites">
          <h2>Your Favorite Movies</h2>
          <div className="movies-grid">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      ) : (
        <div className="favorites-empty">
          <h2>No favorites added yet</h2>
          <p>Start adding some movies to see them here!</p>
        </div>
      )}
    </div>
  );
};

export default Favorite;
