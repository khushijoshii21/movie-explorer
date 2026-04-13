import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import { useMovies } from "./hooks/useMovies";

export default function App() {
  const [query, setQuery] = useState("");
  const { movies, loading, error } = useMovies(query);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white py-8 px-4 text-center shadow-md">
        <h1 className="text-3xl font-bold tracking-tight">🎬 Movie Explorer</h1>
        <p className="text-blue-100 mt-1 text-sm">Browse and search popular movies</p>
        <div className="mt-5">
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <MovieGrid movies={movies} />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-xs py-6 mt-8 border-t">
        Data from <a href="https://www.themoviedb.org" className="underline">TMDB</a>
      </footer>
    </div>
  );
}