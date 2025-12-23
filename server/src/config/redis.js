const redis = require('redis');

const client = redis.createClient({
  url: 'redis://localhost:6379'
});

client.on('connect', () => console.log('Redis connected'));
client.on('error', (err) => console.log('Redis error', err));

client.connect(); // redis v4

module.exports = client;
