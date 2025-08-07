import { Router } from 'express';
const router = Router();
// eslint-disable-next-line no-undef
import User, { findOne } from '../model/user';

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully ✅' });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed', details: err.message });
  }
});

// Test route
router.get('/', (req, res) => {
  res.send('Auth route working ✅');
});

export default router;
