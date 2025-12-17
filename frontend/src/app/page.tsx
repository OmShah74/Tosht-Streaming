import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="container mx-auto p-4 flex flex-col items-center justify-center h-screen">
      <h1 className="text-5xl font-bold mb-4">Welcome to Tosht Streaming</h1>
      <p className="text-xl mb-8 text-gray-400">Your next favorite movie is just a click away.</p>
      <Link href="/movies" className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors">
        Browse Movies
      </Link>
    </div>
  );
}