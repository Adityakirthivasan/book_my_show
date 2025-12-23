import React from 'react';
import { Link } from 'react-router-dom';
import { Clapperboard } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="bg-secondary/90 backdrop-blur-md px-6 py-4 flex justify-between items-center sticky top-0 z-50 border-b border-white/10">
            <Link to="/" className="flex items-center gap-2 text-primary font-bold text-2xl font-mono tracking-tighter hover:scale-105 transition-transform">
                <Clapperboard size={32} />
                <span>BookMyShow</span>
            </Link>
            <div className="flex gap-4">
                <Link to="/login" className="px-4 py-2 text-sm font-medium hover:text-primary transition-colors">
                    Login
                </Link>
                <Link to="/signup" className="px-4 py-2 bg-primary text-white rounded-md text-sm font-bold shadow-lg shadow-primary/30 hover:bg-red-700 transition-all hover:scale-105">
                    Sign Up
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
