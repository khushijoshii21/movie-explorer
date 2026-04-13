const IMG_BASE = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }) {
  const { title, poster_path, overview, vote_average, release_date } = movie;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {poster_path ? (
        <img
          src={`${IMG_BASE}${poster_path}`}
          alt={title}
          className="w-full h-72 object-cover"
        />
      ) : (
        <div className="w-full h-72 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
          No Image
        </div>
      )}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h2 className="font-bold text-gray-900 text-lg leading-tight line-clamp-2">{title}</h2>
        <p className="text-gray-500 text-sm line-clamp-3 flex-1">{overview || "No description available."}</p>
        <div className="flex items-center justify-between mt-2 text-sm">
          <span className="bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">
            ⭐ {vote_average?.toFixed(1) ?? "N/A"}
          </span>
          <span className="text-gray-400">{release_date?.slice(0, 4) || "—"}</span>
        </div>
      </div>
    </div>
  );
}