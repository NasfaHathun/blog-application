const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Blog = require('../models/Blog');
const auth = require('../middleware/auth');

const router = express.Router();

const IMAGE_RE = /^data:image\/(png|jpeg|jpg|gif|webp);base64,/;
const BIO_MAX = 300;

const sign = (user) =>
  jwt.sign({ id: user._id.toString(), name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' });

const publicUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
});

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required' });
    if (password.length < 6)
      return res.status(400).json({ message: 'Password must be at least 6 characters' });

    const cleanEmail = email.toLowerCase().trim();
    const exists = await User.findOne({ email: cleanEmail });
    if (exists) return res.status(409).json({ message: 'Email already registered' });

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: await bcrypt.hash(password, 10),
    });

    res.status(201).json({ token: sign(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong on the server' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password are required' });

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: 'Invalid email or password' });

    res.json({ token: sign(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong on the server' });
  }
});

// GET /api/auth/me  (logged-in user's profile, with totals across their blogs)
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const blogs = await Blog.find({ authorId: user._id }, 'views likes');
    const totalViews = blogs.reduce((sum, b) => sum + (b.views || 0), 0);
    const totalLikes = blogs.reduce((sum, b) => sum + (b.likes || []).length, 0);

    res.json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      bio: user.bio || '',
      avatar: user.avatar || '',
      cover: user.cover || '',
      joinedAt: user.createdAt.toISOString(),
      blogCount: blogs.length,
      totalViews,
      totalLikes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load profile' });
  }
});

// PUT /api/auth/me  (name, bio, avatar, cover). Email is not editable here.
router.put('/me', auth, async (req, res) => {
  try {
    const { name, bio, avatar, cover } = req.body;
    const updates = {};

    if (name !== undefined) {
      const clean = String(name).trim();
      if (!clean) return res.status(400).json({ message: 'Name is required' });
      if (clean.length > 60) return res.status(400).json({ message: 'Name is too long' });
      updates.name = clean;
    }

    if (bio !== undefined) {
      const clean = String(bio).trim();
      if (clean.length > BIO_MAX)
        return res.status(400).json({ message: `Bio must be ${BIO_MAX} characters or less` });
      updates.bio = clean;
    }

    if (avatar !== undefined) {
      if (avatar && !IMAGE_RE.test(avatar))
        return res.status(400).json({ message: 'Profile picture must be a PNG, JPG, GIF or WebP image' });
      if (avatar && avatar.length > 1.5 * 1024 * 1024)
        return res.status(400).json({ message: 'Profile picture must be 1 MB or smaller' });
      updates.avatar = avatar || '';
    }

    if (cover !== undefined) {
      if (cover && !IMAGE_RE.test(cover))
        return res.status(400).json({ message: 'Cover image must be a PNG, JPG, GIF or WebP image' });
      if (cover && cover.length > 3 * 1024 * 1024)
        return res.status(400).json({ message: 'Cover image must be 2 MB or smaller' });
      updates.cover = cover || '';
    }

    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({ id: user._id.toString(), name: user.name, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not update profile' });
  }
});

// PUT /api/auth/password  (verify current password, then set a new one)
router.put('/password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      return res.status(400).json({ message: 'Current and new password are required' });
    if (newPassword.length < 6)
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    if (newPassword === currentPassword)
      return res.status(400).json({ message: 'New password must be different from the current one' });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const ok = await bcrypt.compare(currentPassword, user.password);
    if (!ok) return res.status(401).json({ message: 'Current password is incorrect' });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: 'Password changed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not change password' });
  }
});

module.exports = router;