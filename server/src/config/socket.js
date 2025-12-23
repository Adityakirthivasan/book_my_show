const { Server } = require("socket.io");
const Seat = require("../models/Seat");

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on('join-show', (showId) => {
      socket.join(`show-${showId}`);
      console.log(`Socket ${socket.id} joined show-${showId}`);
    });

    socket.on('leave-show', (showId) => {
      socket.leave(`show-${showId}`);
    });
  });

  // Helper to emit seats to all clients
  /* 
   * Refactored to emit only to specific show room.
   * This method now expects a showId to broadcast updates only to relevant users.
   * If no showId is passed, it does nothing (safe default).
   */
  io.sendSeatsUpdate = async function (showId) {
    if (!showId) return;
    try {
      const seats = await Seat.findAll({ where: { ShowId: showId }, raw: true });
      io.to(`show-${showId}`).emit("seat-update", seats);
    } catch (err) {
      console.error("Error sending seat update:", err);
    }
  };
};


const getIO = () => io;
module.exports = { initSocket, getIO };
