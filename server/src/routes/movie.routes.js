const router = require('express').Router();
const controller = require('../controllers/movie.controller');

router.get('/', controller.getMovies);
router.post('/', controller.createMovie);

module.exports = router;
