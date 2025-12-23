const express = require('express');
const cors = require('cors');

const movieRoutes = require('./routes/movie.routes');
const showRoutes = require('./routes/show.routes');
const seatRoutes = require('./routes/seat.routes');

const bookingRoutes = require('./routes/booking.routes');
const authRoutes = require('./routes/auth.routes');


const app = express();

app.use(cors());
app.use(express.json());

app.use('/movies', movieRoutes);
app.use('/shows', showRoutes);
app.use('/seats', seatRoutes);
app.use('/bookings', bookingRoutes);
app.use('/auth', authRoutes);


module.exports = app;
