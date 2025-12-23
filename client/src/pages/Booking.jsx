import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';
import { Armchair, Monitor, Check, X, Clock, MapPin, Ticket, User, RefreshCw, CheckCircle, CreditCard, XCircle } from 'lucide-react';
import clsx from 'clsx';

const Booking = () => {
    const { id } = useParams();
    const socket = useSocket();
    const [seats, setSeats] = useState([]);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [userName, setUserName] = useState('');
    const [loading, setLoading] = useState(false);

    // Booking Status State
    const [bookingState, setBookingState] = useState({
        status: 'IDLE', // IDLE, HELD, BOOKED
        bookingId: null,
        heldBy: null
    });

    const snapshot = selectedSeat
        ? seats.find(s => s.id === selectedSeat) || null
        : null;

    useEffect(() => {
        fetchSeats();
        if (socket && id) {
            socket.emit('join-show', id);
            socket.on('seat-update', (updatedSeats) => {
                setSeats(updatedSeats);
            });
        }
        return () => {
            if (socket && id) socket.emit('leave-show', id);
            socket?.off('seat-update');
        };
    }, [socket, id]);

    const fetchSeats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/seats', { params: { showId: id } });
            setSeats(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSeatClick = (seatId) => {
        if (selectedSeat === seatId) {
            setSelectedSeat(null);
            setBookingState({ status: 'IDLE', bookingId: null, heldBy: null });
        } else {
            setSelectedSeat(seatId);
            setBookingState({ status: 'IDLE', bookingId: null, heldBy: null });
        }
    };

    const holdSeat = async () => {
        if (!selectedSeat || !userName) return alert("Please select a seat and enter your name.");

        // Pre-flight check
        const currentSeat = seats.find(s => s.id === selectedSeat);
        if (currentSeat && currentSeat.status !== 'AVAILABLE') {
            return alert("This seat is already unavailable.");
        }

        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/seats/lock', {
                seatId: selectedSeat,
                user: userName
            });
            if (res.data.success) {
                setBookingState({
                    status: 'HELD',
                    bookingId: res.data.holdId,
                    heldBy: userName
                });
            }
        } catch (err) {
            alert(err.response?.data?.message || "Failed to hold seat");
        } finally {
            setLoading(false);
        }
    };

    const confirmBooking = async () => {
        if (!selectedSeat) return;
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/seats/confirm', {
                seatId: selectedSeat,
                user: userName
            });
            setBookingState(prev => ({ ...prev, status: 'BOOKED' }));
        } catch (err) {
            alert(err.response?.data?.message || "Failed to confirm");
        } finally {
            setLoading(false);
        }
    };

    const cancelHold = async () => {
        if (!selectedSeat) return;
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/seats/unlock', {
                seatId: selectedSeat
            });
            setBookingState({ status: 'IDLE', bookingId: null, heldBy: null });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Helper to determine seat visual state
    const getSeatColor = (seat) => {
        if (seat.id === selectedSeat) return "text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)] scale-110";
        switch (seat.status) {
            case 'AVAILABLE': return "text-slate-700 hover:text-slate-400 hover:scale-105 cursor-pointer";
            case 'LOCKED': return "text-amber-500/50 cursor-not-allowed"; // Keep amber for temporary locks (caution)
            case 'BOOKED': return "text-slate-800/50 cursor-not-allowed"; // Fade out booked seats
            default: return "text-slate-800";
        }
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-rose-500/30">

            {/* Ambient Background Glow */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/10 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 flex flex-col lg:flex-row gap-8 h-screen bg-neutral-950/80 backdrop-blur-sm">

                {/* LEFT: Cinema Hall */}
                <div className="flex-1 flex flex-col items-center justify-center relative bg-neutral-900/50 rounded-3xl border border-neutral-800/50 p-8 shadow-2xl">

                    {/* Screen Curve */}
                    <div className="w-2/3 mb-16 relative">
                        <div className="h-1 bg-gradient-to-r from-transparent via-rose-500/50 to-transparent rounded-full mb-4 shadow-[0_0_20px_rgba(244,63,94,0.3)]" />
                        <div className="text-center text-xs tracking-[0.3em] text-neutral-500 uppercase flex items-center justify-center gap-2">
                            <Monitor size={14} /> Screen
                        </div>
                        {/* Light Cone Effect */}
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-b from-rose-500/5 to-transparent blur-3xl -z-10 pointer-events-none" />
                    </div>

                    {/* Check for empty */}
                    {!seats.length && (
                        <div className="text-neutral-500 animate-pulse">Loading Cinema Layout...</div>
                    )}

                    {/* Seat Grid */}
                    <div className="grid grid-cols-4 md:grid-cols-8 gap-x-4 gap-y-4 md:gap-x-6 md:gap-y-6">
                        {seats.map(seat => (
                            <button
                                key={seat.id}
                                disabled={seat.status !== 'AVAILABLE' && seat.id !== selectedSeat}
                                onClick={() => handleSeatClick(seat.id)}
                                className={clsx(
                                    "flex flex-col items-center justify-center transition-all duration-300 relative group",
                                    getSeatColor(seat)
                                )}
                            >
                                <Armchair size={32} strokeWidth={1.5} className={clsx("transition-transform", seat.id === selectedSeat && "fill-rose-500/20")} />
                                <span className={clsx(
                                    "absolute -bottom-4 text-[10px] font-medium tracking-wider opacity-0 group-hover:opacity-100 transition-opacity",
                                    seat.id === selectedSeat ? "text-rose-500 opacity-100" : "text-neutral-500"
                                )}>
                                    {seat.seatNumber}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="mt-16 flex items-center gap-6 text-xs text-neutral-400 bg-neutral-950/50 px-6 py-3 rounded-full border border-neutral-800">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-700" /> Available</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" /> Selected</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500/50" /> Locked</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-800" /> Booked</div>
                    </div>
                </div>

                {/* RIGHT: Booking Panel */}
                <div className="w-full lg:w-[400px] flex flex-col justify-center">
                    <div className="bg-neutral-900/80 backdrop-blur-xl border border-neutral-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">

                        {/* Decorative Gradient Line */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500" />

                        <div className="mb-6">
                            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">Interstellar</h2>
                            <div className="flex items-center gap-4 text-neutral-400 text-sm mt-2">
                                <span className="flex items-center gap-1"><Clock size={14} /> 10:00 AM</span>
                                <span className="flex items-center gap-1"><MapPin size={14} /> Screen 1</span>
                                <span className="flex items-center gap-1"><Ticket size={14} /> IMAX 2D</span>
                            </div>
                        </div>

                        {/* Selected Seat Card */}
                        <div className="bg-neutral-950/50 rounded-2xl p-6 border border-neutral-800/50 mb-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold">Seat</p>
                                    <h3 className="text-3xl font-mono text-rose-500 mt-1">
                                        {snapshot ? snapshot.seatNumber : '--'}
                                    </h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold">Price</p>
                                    <h3 className="text-xl text-white mt-1">$12.00</h3>
                                </div>
                            </div>

                            {/* Status Indicator */}
                            {snapshot && (
                                <div className={clsx(
                                    "px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-2 border",
                                    snapshot.status === 'AVAILABLE' ? "bg-slate-500/10 text-slate-400 border-slate-500/20" :
                                        snapshot.status === 'LOCKED' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                                            "bg-neutral-800 text-neutral-500 border-neutral-800"
                                )}>
                                    <div className={clsx("w-1.5 h-1.5 rounded-full",
                                        snapshot.status === 'AVAILABLE' ? "bg-slate-400" :
                                            snapshot.status === 'LOCKED' ? "bg-amber-400 animate-pulse" : "bg-neutral-600"
                                    )} />
                                    {snapshot.status}
                                    {snapshot.status !== 'AVAILABLE' && snapshot.bookedBy && ` by ${snapshot.bookedBy}`}
                                </div>
                            )}
                        </div>

                        {/* User Input & Actions */}
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-neutral-500 font-bold uppercase ml-1 mb-2 block">Your Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                                    <input
                                        type="text"
                                        placeholder="Enter name to book..."
                                        value={userName}
                                        onChange={e => setUserName(e.target.value)}
                                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all placeholder:text-neutral-600"
                                    />
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-2 gap-3 pt-2">
                                <button
                                    onClick={holdSeat}
                                    disabled={loading || !selectedSeat || (snapshot && snapshot.status !== 'AVAILABLE')}
                                    className="col-span-2 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-rose-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? <RefreshCw className="animate-spin" size={18} /> : <CheckCircle size={18} />}
                                    Hold Seat
                                </button>

                                <button
                                    onClick={confirmBooking}
                                    disabled={loading || !selectedSeat || (snapshot && snapshot.status !== 'LOCKED') || (snapshot && snapshot.bookedBy !== userName)}
                                    className="py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold rounded-xl border border-neutral-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    <CreditCard size={16} /> Confirm
                                </button>

                                <button
                                    onClick={cancelHold}
                                    disabled={loading || !selectedSeat || (snapshot && snapshot.status !== 'LOCKED') || (snapshot && snapshot.bookedBy !== userName)}
                                    className="py-3 bg-neutral-800 hover:bg-red-900/30 text-neutral-400 hover:text-red-400 font-semibold rounded-xl border border-neutral-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    <XCircle size={16} /> Cancel
                                </button>
                            </div>
                        </div>

                        {/* Footer Info */}
                        <div className="mt-6 text-center">
                            <p className="text-[10px] text-neutral-600 uppercase tracking-widest">Secure Payment Processing</p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
