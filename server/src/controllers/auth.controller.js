const authService = require('../services/auth.service');

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const user = await authService.signup(name, email, password);
    res.json({ success: true, user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const token = await authService.login(email, password);
    res.json({ success: true, token });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
