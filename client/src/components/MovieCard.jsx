import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Star } from 'lucide-react';

const MovieCard = ({ movie }) => {
    return (
        <div className="group relative bg-secondary rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2">
            <div className="aspect-[2/3] overflow-hidden">
                <img
                    src={movie.poster || `https://placehold.co/400x600/1a1a1a/e50914?text=${encodeURIComponent(movie.title)}`}
                    alt={movie.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">{movie.title}</h3>
                <div className="flex items-center gap-2 text-gray-300 text-xs mb-3">
                    <span className="flex items-center gap-1"><Star size={12} className="text-yellow-500 fill-yellow-500" /> {movie.rating || 'N/A'}</span>
                    <span>•</span>
                    <span>{movie.genre || 'Action'}</span>
                    <span>•</span>
                    <span>{movie.duration || '2h 10m'}</span>
                </div>
                <Link
                    to={`/book/${movie.id}`}
                    className="block w-full text-center py-2 bg-primary hover:bg-red-700 text-white font-bold rounded shadow-lg shadow-red-900/50 transition-colors"
                >
                    Book Now
                </Link>
            </div>
        </div>
    );
};

export default MovieCard;
