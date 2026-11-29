const express = require('express');
const auth = require('../middleware/auth');
const db = require('../utils/db');

const router = express.Router();
const CATEGORIES = ['Technology', 'Lifestyle', 'Education', 'Travel', 'Food', 'Sports', 'Fashion', 'Entertainment', 'Health', 'Other'];

// GET /api/blogs?category=Technology  (public, optional filter)
router.get('/', (req, res) => {
  const { category } = req.query;
  let blogs = db.read().blogs;
  if (category && category !== 'All') {
    blogs = blogs.filter((b) => (b.category || 'Other') === category);
  }
  res.json(blogs.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
});

// GET /api/blogs/mine  (logged-in user's blogs)
router.get('/mine', auth, (req, res) => {
  const blogs = db.read().blogs
    .filter((b) => b.authorId === req.user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json(blogs);
});

// GET /api/blogs/:id  (public: one blog)
router.get('/:id', (req, res) => {
  const blog = db.read().blogs.find((b) => b.id === req.params.id);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });
  res.json(blog);
});

// POST /api/blogs  (create)
router.post('/', auth, (req, res) => {
  const { title, content, category } = req.body;
  if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });
  if (!CATEGORIES.includes(category)) return res.status(400).json({ message: 'Please select a valid category' });

  const data = db.read();
  const blog = {
    id: db.newId(),
    title: title.trim(),
    content: content.trim(),
    category,
    authorId: req.user.id,
    authorName: req.user.name,
    createdAt: new Date().toISOString(),
  };
  data.blogs.push(blog);
  db.write(data);
  res.status(201).json(blog);
});

// DELETE /api/blogs/:id  (only the owner)
router.delete('/:id', auth, (req, res) => {
  const data = db.read();
  const blog = data.blogs.find((b) => b.id === req.params.id);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });
  if (blog.authorId !== req.user.id) return res.status(403).json({ message: 'Not allowed' });
  data.blogs = data.blogs.filter((b) => b.id !== blog.id);
  db.write(data);
  res.json({ message: 'Deleted' });
});

module.exports = router;