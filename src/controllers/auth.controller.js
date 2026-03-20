const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // DEBUG logs
    console.log('=== LOGIN ATTEMPT ===');
    console.log('Body received:', req.body);
    console.log('Username:', username);
    console.log('Password:', password);

    const usersCol = mongoose.connection.db.collection('users');

    const user = await usersCol.findOne({ 
      username: username,
      password: password,
      active: true
    });

    console.log('User found:', user);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id.toString(), role: user.role, name: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, role: user.role, name: user.username });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: err.message });
  }
};