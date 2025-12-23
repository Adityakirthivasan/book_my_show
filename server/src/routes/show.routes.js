const router = require('express').Router();
const controller = require('../controllers/show.controller');

router.get('/', controller.getShows);
router.post('/', controller.createShow);

module.exports = router;
