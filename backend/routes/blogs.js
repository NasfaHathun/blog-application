const express = require('express');
const mongoose = require('mongoose');
const auth = require('../middleware/auth');
const Blog = require('../models/Blog');

const router = express.Router();
const CATEGORIES = ['Technology', 'Lifestyle', 'Education', 'Travel', 'Food', 'Sports', 'Fashion', 'Entertainment', 'Health', 'Other'];

// Adds the author's current name (from the populated User) so renamed users show their new name everywhere
function withAuthorName(blog) {
  const populatedAuthor = blog.authorId && blog.authorId.name ? blog.authorId : null;
  const authorIdStr = populatedAuthor ? populatedAuthor._id.toString() : String(blog.authorId);
  const authorName = populatedAuthor ? populatedAuthor.name : blog.authorName;

  const obj = blog.toJSON();
  obj.authorId = authorIdStr;
  obj.authorName = authorName;
  return obj;
}

// Loads blogs with the author's name populated
const withAuthor = (query) => query.populate('authorId', 'name');

// GET /api/blogs?category=Technology  (public)
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'All' ? { category } : {};
    const blogs = await withAuthor(Blog.find(filter).sort({ createdAt: -1 }));
    res.json(blogs.map(withAuthorName));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load blogs' });
  }
});

// GET /api/blogs/mine  (logged-in user's blogs)
// Must stay above "/:id", otherwise "mine" is read as an id
router.get('/mine', auth, async (req, res) => {
  try {
    const blogs = await withAuthor(Blog.find({ authorId: req.user.id }).sort({ createdAt: -1 }));
    res.json(blogs.map(withAuthorName));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load your blogs' });
  }
});

// GET /api/blogs/:id  (public: one blog)
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });
    const blog = await withAuthor(Blog.findById(req.params.id));
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(withAuthorName(blog));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load blog' });
  }
});

// POST /api/blogs  (create)
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, category, featuredImage } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });
    if (!CATEGORIES.includes(category)) return res.status(400).json({ message: 'Please select a valid category' });
    if (featuredImage && !/^data:image\/(png|jpeg|jpg|gif|webp);base64,/.test(featuredImage))
      return res.status(400).json({ message: 'Featured image must be a PNG, JPG, GIF or WebP file' });
    if (featuredImage && featuredImage.length > 3 * 1024 * 1024)
      return res.status(400).json({ message: 'Featured image is too large (max 2 MB)' });

    const blog = await Blog.create({
      title: title.trim(),
      content: content.trim(),
      category,
      featuredImage: featuredImage || '',
      authorId: req.user.id,
      authorName: req.user.name,
    });
    const created = await withAuthor(Blog.findById(blog._id));
    res.status(201).json(withAuthorName(created));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not create blog' });
  }
});

// PUT /api/blogs/:id  (only the owner can edit)
router.put('/:id', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });

    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (blog.authorId.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not allowed' });

    const { title, content, category, featuredImage } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });
    if (!CATEGORIES.includes(category)) return res.status(400).json({ message: 'Please select a valid category' });
    if (featuredImage !== undefined && featuredImage !== '' &&
        !/^data:image\/(png|jpeg|jpg|gif|webp);base64,/.test(featuredImage)) {
      return res.status(400).json({ message: 'Featured image must be a PNG, JPG, GIF or WebP file' });
    }

    blog.title = title.trim();
    blog.content = content.trim();
    blog.category = category;
    if (featuredImage !== undefined) blog.featuredImage = featuredImage;

    await blog.save();
    const updated = await withAuthor(Blog.findById(blog._id));
    res.json(withAuthorName(updated));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not update blog' });
  }
});

// DELETE /api/blogs/:id  (only the owner)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (blog.authorId.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not allowed' });

    await blog.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not delete blog' });
  }
});

module.exports = router;