require('dotenv').config();
const http = require('http');
const app = require('./src/app');
const { initSocket } = require('./src/config/socket');
const sequelize = require('./src/config/db');
const { cleanupExpiredLocks } = require('./src/services/seatLock.service');

// Start Cleanup Job (every 60s)
setInterval(cleanupExpiredLocks, 60 * 1000);

const server = http.createServer(app);
initSocket(server);

sequelize.sync().then(() => {
  server.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
});
