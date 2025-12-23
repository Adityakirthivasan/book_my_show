import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Film } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock Login
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full z-0">
                <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-indigo-900/20 rounded-full blur-[150px]" />
                <div className="absolute bottom-[-20%] left-[-20%] w-[60%] h-[60%] bg-rose-900/20 rounded-full blur-[150px]" />
            </div>

            <div className="max-w-md w-full relative z-10 bg-neutral-900/50 backdrop-blur-xl border border-neutral-800 p-8 rounded-3xl shadow-2xl">

                {/* Logo Area */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-tr from-rose-500 to-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-4">
                        <Film className="text-white" size={32} />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                    <p className="text-neutral-400">Sign in to your cinema account</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-neutral-500 uppercase mb-2 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3.5 pl-11 pr-4 text-neutral-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-neutral-500 uppercase mb-2 ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3.5 pl-11 pr-4 text-neutral-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer text-neutral-400 hover:text-white transition-colors">
                            <input type="checkbox" className="rounded border-neutral-800 bg-neutral-900 text-rose-500 focus:ring-rose-500 ring-offset-neutral-950" />
                            Remember me
                        </label>
                        <a href="#" className="text-rose-500 hover:text-rose-400 font-medium">Forgot Password?</a>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold rounded-xl shadow-lg shadow-rose-900/20 transition-all flex items-center justify-center gap-2 group"
                    >
                        Sign In <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-neutral-500">
                    Don't have an account? <a href="/signup" className="text-white hover:text-rose-500 font-medium transition-colors">Sign Up</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
