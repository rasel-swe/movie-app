import React, { useEffect, useState } from "react";
import "../css/Home.css";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../services/api";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [backupMovies, setBackupMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Load popular movies by page
  const loadPopularMovies = async (page = 1) => {
    setLoading(true);
    try {
      const data = await getPopularMovies(page);
      setMovies(data);
      setBackupMovies(data);
      setTotalPages(10);
      setIsSearching(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPopularMovies(currentPage);
  }, [currentPage]);

  // Search API
  const performSearch = async (query, page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const { results, totalPages } = await searchMovies(query, page);
      setMovies(results);
      setTotalPages(totalPages);
      setIsSearching(true);
    } catch (err) {
      setError("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle live suggestions
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      setMovies(backupMovies);
      return;
    }

    const debounceTimer = setTimeout(async () => {
      try {
        const { results } = await searchMovies(searchTerm, 1);
        setSuggestions(results.slice(0, 5)); // Show top 5 suggestions
        setShowSuggestions(true);
      } catch {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, backupMovies]);

  // Submit search
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setCurrentPage(1);
      loadPopularMovies(1);
      return;
    }
    setCurrentPage(1);
    performSearch(searchTerm, 1);
    setShowSuggestions(false);
  };

  // Click on suggestion
  const handleSuggestionClick = (title) => {
    setSearchTerm(title);
    setCurrentPage(1);
    performSearch(title, 1);
    setShowSuggestions(false);
  };

  // Pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
    isSearching ? performSearch(searchTerm, page) : loadPopularMovies(page);
  };

  return (
    <div className="home">
      <form onSubmit={handleSearchSubmit} className="search-form">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          type="text"
          placeholder="Search Movie..."
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>

        {/* Live Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <ul className="suggestions-list">
            {suggestions.map((movie) => (
              <li
                key={movie.id}
                onClick={() => handleSuggestionClick(movie.title)}
              >
                {movie.title} ({movie.release_date?.split("-")[0]})
              </li>
            ))}
          </ul>
        )}
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading movies...</div>
      ) : (
        <>
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>

          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Prev
            </button>

            {[...Array(totalPages).keys()]
              .slice(Math.max(0, currentPage - 3), Math.min(totalPages, currentPage + 2))
              .map((pageNum) => (
                <button
                  key={pageNum + 1}
                  className={currentPage === pageNum + 1 ? "active" : ""}
                  onClick={() => handlePageChange(pageNum + 1)}
                >
                  {pageNum + 1}
                </button>
              ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
