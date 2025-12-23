const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const redisClient = require('../config/redis');

exports.signup = async (name, email, password) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw new Error('Email already exists');

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash });

  return { id: user.id, name: user.name, email: user.email };
};

exports.login = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('User not found');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Invalid password');

  const token = jwt.sign({ id: user.id, email: user.email }, 'secret_key');

  return token;
};
