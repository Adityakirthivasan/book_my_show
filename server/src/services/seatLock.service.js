const Seat = require("../models/Seat");
const { getIO } = require("../config/socket");
const { v4: uuidv4 } = require('uuid');

const LOCK_DURATION = 300; // 5 minutes

// ... existing code ...

exports.lockSeat = async (seatId, user = 'Anonymous') => {
  const seat = await Seat.findByPk(seatId);
  if (!seat) throw new Error("Seat not found");

  if (!user || user.trim() === '' || user === 'Anonymous') {
    throw new Error("Name is required to hold a seat");
  }

  // Check if already locked/booked
  console.log(`[LockSeat] Attempting to lock seat ${seatId}. Current Status: ${seat.status}, BookedBy: ${seat.bookedBy}`);


  if (seat.status !== 'AVAILABLE') {
    // Check if expired
    if (seat.status === 'LOCKED' && seat.holdExpiresAt && new Date() > seat.holdExpiresAt) {
      // Expired, allow re-locking
      console.log(`Lock expired for seat ${seatId}`);
    } else {
      throw new Error("Seat is not available");
    }
  }

  const holdId = uuidv4();
  const expiresAt = new Date(Date.now() + LOCK_DURATION * 1000);

  await seat.update({
    status: 'LOCKED',
    holdExpiresAt: expiresAt,
    holdId: holdId,
    bookedBy: user
  });

  // Notify via Socket
  const io = getIO();
  if (io && seat.ShowId) {
    io.sendSeatsUpdate(seat.ShowId);
  }

  return { holdId, expiresAt };
};

exports.unlockSeat = async (seatId) => {
  const seat = await Seat.findByPk(seatId);
  if (!seat) throw new Error("Seat not found");

  if (seat.status === 'BOOKED') {
    throw new Error("Cannot unlock a BOOKED seat");
  }

  await seat.update({
    status: 'AVAILABLE',
    holdExpiresAt: null,
    holdId: null,
    bookedBy: null
  });

  const io = getIO();
  if (io) {
    const seat = await Seat.findByPk(seatId);
    if (seat && seat.ShowId) io.sendSeatsUpdate(seat.ShowId);
  }
};

exports.confirmSeat = async (seatId, user = 'Anonymous') => {
  const seat = await Seat.findByPk(seatId);
  if (!seat) throw new Error("Seat not found");

  // Validate ownership and status
  if (seat.status !== 'LOCKED') {
    throw new Error("Seat is not currently held. Please hold the seat first.");
  }

  if (seat.bookedBy !== user) {
    throw new Error("Seat is locked by another user");
  }

  await seat.update({
    status: 'BOOKED',
    holdExpiresAt: null,
    holdId: null,
    bookedBy: user,
    bookedAt: new Date()
  }, { where: { id: seatId } });

  const io = getIO();
  if (io) {
    // Fetch seat to get ShowId if needed, but here we only have ID. 
    // Optimized: The controller should probably pass the seat object or we fetch it.
    // For now, let's fetch the seat to get the ShowId.
    const seat = await Seat.findByPk(seatId);
    if (seat && seat.ShowId) {
      io.sendSeatsUpdate(seat.ShowId);
    }
  }
};

// Cleanup Job
const { Op } = require('sequelize');
exports.cleanupExpiredLocks = async () => {
  try {
    const expiredSeats = await Seat.findAll({
      where: {
        status: 'LOCKED',
        holdExpiresAt: { [Op.lt]: new Date() }
      }
    });

    if (expiredSeats.length > 0) {
      console.log(`Cleaning up ${expiredSeats.length} expired locks`);
      for (const seat of expiredSeats) {
        await seat.update({
          status: 'AVAILABLE',
          holdExpiresAt: null,
          holdId: null,
          bookedBy: null
        });
        // Emit update
        const io = getIO();
        if (io && seat.ShowId) io.sendSeatsUpdate(seat.ShowId);
      }
    }
  } catch (err) {
    console.error("Cleanup error:", err);
  }
};
