import { notFound } from 'next/navigation'
import MovieCard from '@/app/components/MovieCard'

async function getMovie(movieId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/movies/${movieId}`,
    { cache: 'no-store' }
  )

  if (!res.ok) {
    if (res.status === 404) notFound()
    throw new Error('Failed to fetch movie data')
  }

  return res.json()
}

async function getRecommendations(movieId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/recommendations/${movieId}`,
    { cache: 'no-store' }
  )

  if (!res.ok) return []
  return res.json()
}

export default async function MovieDetailsPage({
  params,
}: {
  params: Promise<{ movieId: string }>
}) {
  // ✅ REQUIRED IN NEXT.JS 16
  const { movieId } = await params

  if (!movieId || isNaN(Number(movieId))) {
    notFound()
  }

  const movie = await getMovie(movieId)
  const recommendations = await getRecommendations(movieId)

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={movie.poster_url || 'https://via.placeholder.com/500x750?text=No+Image'}
          alt={movie.title}
          className="w-full md:w-1/3 rounded-lg object-cover shadow-lg"
        />

        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            {movie.title} ({movie.year})
          </h1>

          <p className="text-lg mt-2 text-gray-400">
            <span className="font-semibold text-gray-300">Genres:</span>{' '}
            {movie.genres?.join(', ') || 'N/A'}
          </p>

          <p className="mt-4 text-gray-300">
            {movie.plot || 'No plot available.'}
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-6 border-l-4 border-red-500 pl-4">
          Recommended Movies
        </h2>

        {recommendations.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {recommendations.map((rec: any) => (
              <MovieCard key={rec.id} movie={rec} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">
            No recommendations found for this movie.
          </p>
        )}
      </div>
    </div>
  )
}
