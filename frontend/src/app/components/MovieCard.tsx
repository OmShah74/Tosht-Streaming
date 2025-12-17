import Link from 'next/link';

interface Movie {
  id: number;
  title: string;
  year: number;
  poster_url: string | null;
}

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movies/${movie.id}`} className="block group">
      <div className="border border-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-red-500/50 transition-shadow duration-300 h-full bg-gray-900">
        <img 
          src={movie.poster_url || 'https://via.placeholder.com/500x750?text=No+Image'} 
          alt={`Poster for ${movie.title}`} 
          className="w-full h-auto object-cover aspect-[2/3] group-hover:scale-105 transition-transform duration-300"
        />
        <div className="p-4">
          <h3 className="font-bold text-lg truncate text-white" title={movie.title}>{movie.title}</h3>
          <p className="text-gray-400">{movie.year}</p>
        </div>
      </div>
    </Link>
  );
}