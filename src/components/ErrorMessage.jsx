export default function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center mt-24 text-center gap-3">
      <span className="text-5xl">⚠️</span>
      <p className="text-red-500 text-lg font-medium">{message}</p>
      <p className="text-gray-400 text-sm">Check your API key or network connection.</p>
    </div>
  );
}