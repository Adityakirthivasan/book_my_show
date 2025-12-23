const router = require('express').Router();
const seatController = require('../controllers/seat.controller');

router.get('/', seatController.getAllSeats);
router.post('/lock', seatController.lockSeat);

router.post('/unlock', seatController.unlockSeat);
router.post('/confirm', seatController.confirmSeat);

module.exports = router;
