import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, Calendar, Ticket, Film } from 'lucide-react';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDateIndex, setSelectedDateIndex] = useState({}); // { movieId: index }
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await axios.get('http://localhost:5000/movies');
                if (Array.isArray(response.data)) {
                    setMovies(response.data);
                    // Initialize selected date index for each movie
                    const initialIndices = {};
                    response.data.forEach(m => { initialIndices[m.id] = 0; });
                    setSelectedDateIndex(initialIndices);
                }
            } catch (error) {
                console.error("Failed to fetch movies", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMovies();
    }, []);

    const handleFormatTime = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatDateTab = (dateStr) => {
        const date = new Date(dateStr);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
        return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    };

    const handleDateSelect = (movieId, index) => {
        setSelectedDateIndex(prev => ({ ...prev, [movieId]: index }));
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-rose-500/30 pb-20">
            {/* Hero Section / Ambient Glow */}
            <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-indigo-900/20 to-neutral-950 z-0" />
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[80%] bg-rose-600/10 rounded-full blur-[150px]" />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-rose-500">
                        Now Showing
                    </h1>
                    <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
                        Experience cinema like never before. Book your tickets for the latest blockbusters in our premium theatres.
                    </p>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-20">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {movies.map(movie => {
                            // Sort dates if they exist, otherwise empty
                            const sortedDates = movie.ShowDates
                                ? [...movie.ShowDates].sort((a, b) => new Date(a.date) - new Date(b.date))
                                : [];

                            const activeDateIndex = selectedDateIndex[movie.id] || 0;
                            const activeDate = sortedDates[activeDateIndex];

                            return (
                                <div key={movie.id} className="group relative bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-3xl overflow-hidden hover:border-rose-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-900/20 hover:-translate-y-2">
                                    {/* Image Container */}
                                    <div className="aspect-[2/3] w-full overflow-hidden relative">
                                        <img
                                            src={movie.poster}
                                            alt={movie.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent opacity-80" />

                                        {/* Floating Stats */}
                                        <div className="absolute top-4 right-4 bg-neutral-950/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10">
                                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                            <span className="text-xs font-bold">{movie.rating}</span>
                                        </div>

                                        <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                            <div className="flex items-center gap-2 mb-2 text-rose-400 text-xs font-bold tracking-wider uppercase">
                                                <span>{movie.genre}</span>
                                                <span>•</span>
                                                <span>{movie.duration}</span>
                                            </div>
                                            <h2 className="text-3xl font-bold text-white mb-2 leading-tight">{movie.title}</h2>
                                            <p className="text-neutral-400 text-sm line-clamp-2 mb-6 group-hover:text-neutral-300 transition-colors">
                                                {movie.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions / Shows */}
                                    <div className="p-6 pt-0 bg-neutral-950/0">
                                        <div className="border-t border-neutral-800 pt-4">

                                            {/* Date Tabs */}
                                            <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-2">
                                                {sortedDates.length > 0 ? sortedDates.map((showDate, idx) => (
                                                    <button
                                                        key={showDate.id}
                                                        onClick={() => handleDateSelect(movie.id, idx)}
                                                        className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${idx === activeDateIndex
                                                                ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/40'
                                                                : 'bg-neutral-800 text-neutral-500 hover:bg-neutral-700 hover:text-neutral-300'
                                                            }`}
                                                    >
                                                        {formatDateTab(showDate.date)}
                                                    </button>
                                                )) : (
                                                    <span className="text-[10px] text-neutral-600 uppercase">No dates</span>
                                                )}
                                            </div>

                                            <h3 className="text-xs font-bold text-neutral-500 uppercase flex items-center gap-2 mb-3">
                                                <Clock size={12} /> Showtimes
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {activeDate && activeDate.Shows && activeDate.Shows.length > 0 ? activeDate.Shows.map(show => (
                                                    <button
                                                        key={show.id}
                                                        onClick={() => navigate(`/book/${show.id}`)}
                                                        className="px-4 py-2 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-bold hover:bg-rose-600 hover:text-white transition-all flex items-center gap-2 border border-neutral-700 hover:border-rose-500 hover:shadow-lg hover:shadow-rose-900/40"
                                                    >
                                                        {handleFormatTime(show.showTime)}
                                                    </button>
                                                )) : (
                                                    <span className="text-neutral-600 italic text-sm">Select dates to see shows</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Simple Footer */}
            <div className="mt-20 text-center text-neutral-600 text-sm">
                <p className="flex items-center justify-center gap-2 mb-2"><Film size={16} /> BookMyShow Premium</p>
                <p>&copy; 2025 All rights reserved.</p>
            </div>
        </div>
    );
};

export default Home;
