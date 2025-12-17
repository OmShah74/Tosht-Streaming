import MovieCard from '@/app/components/MovieCard';

interface Movie {
  id: number;
  title: string;
  year: number;
  poster_url: string | null;
}

async function getMovies(): Promise<Movie[] | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies?limit=100`, { cache: 'no-store' });

    if (!res.ok) {
      const errorText = await res.text();
      console.error(`API Error: ${res.status} ${res.statusText}`, errorText);
      throw new Error(`Failed to fetch movies: ${res.status}`);
    }
    return res.json();
  } catch (error) {
    console.error("A critical error occurred in getMovies():", error);
    return null;
  }
}

export default async function MoviesPage() {
  const movies = await getMovies();

  if (!movies) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h1 className="text-3xl font-bold mb-4 text-red-500">Failed to Load Movies</h1>
        <p className="text-lg text-gray-300">There was a problem connecting to the server.</p>
        <p className="mt-2 text-gray-400">Please ensure the backend server is running and check the terminal for error logs.</p>
      </div>
    );
  }
  
  if (movies.length === 0) {
      return (
        <div className="container mx-auto p-4 text-center">
          <h1 className="text-3xl font-bold mb-4">No Movies Found</h1>
          <p className="text-gray-300">The database does not seem to contain any movies.</p>
          <p className="mt-2 text-gray-400">Please ensure the data ingestion script has been run successfully.</p>
        </div>
      );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Browse Movies</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}