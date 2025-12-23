require('dotenv').config();
const { Movie, Show, Seat, ShowDate } = require('./src/models');
const sequelize = require('./src/config/db');

const moviesData = [
    {
        title: "Interstellar",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        genre: "Sci-Fi",
        rating: 8.7,
        duration: "2h 49m"
    },
    {
        title: "Inception",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        poster: "https://image.tmdb.org/t/p/w500/9gk7admal4ZLvd9Zr55uR9PSK6u.jpg",
        genre: "Sci-Fi/Action",
        rating: 8.8,
        duration: "2h 28m"
    },
    {
        title: "The Dark Knight",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        genre: "Action/Crime",
        rating: 9.0,
        duration: "2h 32m"
    },
    {
        title: "Avengers: Endgame",
        description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        genre: "Action/Adventure",
        rating: 8.4,
        duration: "3h 1m"
    },
    {
        title: "Dune: Part Two",
        description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
        poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        genre: "Sci-Fi/Adventure",
        rating: 8.6,
        duration: "2h 46m"
    }
];

const seed = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');
        // Force sync to drop tables and recreate with new usage of ShowDate
        await sequelize.sync({ force: true });
        console.log('Database synced (force: true).');

        const datesToSeed = [0, 1, 2]; // Today, Tomorrow, Day After

        for (const movieData of moviesData) {
            const movie = await Movie.create(movieData);
            console.log(`Created movie: ${movie.title}`);

            for (const dayOffset of datesToSeed) {
                const date = new Date();
                date.setDate(date.getDate() + dayOffset);

                // Create ShowDate
                const showDate = await ShowDate.create({
                    date: date,
                    MovieId: movie.id
                });

                // Create Shows for this date
                const showTimes = [10, 14, 18, 21]; // 10AM, 2PM, 6PM, 9PM

                for (const hour of showTimes) {
                    const showTime = new Date(date);
                    showTime.setHours(hour, 0, 0, 0);

                    const show = await Show.create({
                        showTime,
                        screen: 'Screen ' + (Math.floor(Math.random() * 3) + 1),
                        MovieId: movie.id,
                        ShowDateId: showDate.id
                    });

                    // Create Seats (reduced count for performance demo, 4x6 = 24 seats)
                    const seats = [];
                    for (let r = 1; r <= 4; r++) {
                        const rowLabel = String.fromCharCode(64 + r);
                        for (let c = 1; c <= 6; c++) {
                            seats.push({
                                seatNumber: `${rowLabel}${c}`,
                                status: 'AVAILABLE',
                                ShowId: show.id
                            });
                        }
                    }
                    await Seat.bulkCreate(seats);
                }
                console.log(`  Added 4 shows for ${date.toDateString()}`);
            }
        }

        console.log('Seeding complete!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
};

seed();
