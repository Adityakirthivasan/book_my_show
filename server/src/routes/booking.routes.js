const router = require('express').Router();
const controller = require('../controllers/booking.controller');

router.post('/create', controller.createBooking);
router.post('/cancel', controller.cancelBooking);

module.exports = router;
