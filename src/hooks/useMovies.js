import { useState, useEffect, useCallback } from "react";

const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const headers = {
  Authorization: `Bearer ${TOKEN}`,
  "Content-Type": "application/json",
};

export function useMovies(query) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const endpoint = query
        ? `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=1`
        : `${BASE_URL}/movie/popular?page=1`;

      const res = await fetch(endpoint, { headers });
      if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    const delay = setTimeout(fetchMovies, 400); // debounce
    return () => clearTimeout(delay);
  }, [fetchMovies]);

  return { movies, loading, error };
}