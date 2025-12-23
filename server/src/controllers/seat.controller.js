const seatService = require('../services/seatLock.service');

const { Seat } = require('../models');

exports.getAllSeats = async (req, res) => {
  try {
    const { showId } = req.query;
    if (!showId) {
      return res.status(400).json({ error: "showId is required" });
    }

    const seats = await Seat.findAll({
      where: { ShowId: showId },
      order: [['id', 'ASC']]
    });

    res.json(seats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.lockSeat = async (req, res) => {
  try {
    const { seatId, user } = req.body;
    const result = await seatService.lockSeat(seatId, user);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.unlockSeat = async (req, res) => {
  try {
    const { seatId } = req.body;
    await seatService.unlockSeat(seatId);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.confirmSeat = async (req, res) => {
  try {
    const { seatId, user } = req.body;
    await seatService.confirmSeat(seatId, user);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

