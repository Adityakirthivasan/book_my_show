const { Movie, Show, ShowDate } = require('../models');

exports.getMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll({
      include: [
        {
          model: ShowDate,
          include: [{ model: Show }]
        }
      ]
    });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
