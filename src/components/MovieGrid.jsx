import MovieCard from "./MovieCard";

export default function MovieGrid({ movies }) {
  if (movies.length === 0)
    return <p className="text-center text-gray-400 mt-16 text-lg">No movies found.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}