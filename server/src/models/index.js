const Movie = require('./Movie');
const Show = require('./Show');
const Seat = require('./Seat');
const User = require('./User');
const Booking = require('./Booking');
const ShowDate = require('./ShowDate');

// Associations
Movie.hasMany(Show, { onDelete: 'CASCADE' });
Show.belongsTo(Movie);

Movie.hasMany(ShowDate, { onDelete: 'CASCADE' });
ShowDate.belongsTo(Movie);

ShowDate.hasMany(Show, { onDelete: 'CASCADE' });
Show.belongsTo(ShowDate);

Show.hasMany(Seat, { onDelete: 'CASCADE' });
Seat.belongsTo(Show);

module.exports = {
    Movie,
    Show,
    Seat,
    User,
    Booking,
    ShowDate
};
