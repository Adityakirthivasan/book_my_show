const bookingService = require('../services/booking.service');

exports.createBooking = async (req, res) => {
  res.json({ message: 'Booking created (logic next)' });
};

exports.cancelBooking = async (req, res) => {
  res.json({ message: 'Booking cancelled (logic next)' });
};
