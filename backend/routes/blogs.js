const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const Blog = require('../models/Blog');
const Comment = require('../models/Comment');
const Notification = require('../models/Notification');

const router = express.Router();
// Creates a notification for the blog owner, unless you act on your own blog
async function notifyOwner(blog, type, actor) {
  try {
    const ownerId = ownerIdOf(blog);
    if (!ownerId || ownerId === String(actor.id)) return;
    await Notification.create({
      userId: ownerId,
      type,
      blogId: blog._id,
      blogTitle: blog.title,
      actorName: actor.name,
    });
  } catch (err) {
    console.error('Notification failed:', err.message);
  }
}
const CATEGORIES = ['Technology', 'Lifestyle', 'Education', 'Travel', 'Food', 'Sports', 'Fashion', 'Entertainment', 'Health', 'Other'];

// Reads the logged-in user id from the token, if one is sent (for public routes)
function optionalUserId(req) {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Bearer ')) return null;
  try {
    return jwt.verify(h.slice(7), process.env.JWT_SECRET).id;
  } catch {
    return null;
  }
}

function ownerIdOf(blog) {
  const a = blog.authorId;
  return a && a._id ? a._id.toString() : String(a);
}

// Drafts are visible only to their owner. Old blogs without a status count as published.
function canView(blog, userId) {
  if (blog.status !== 'draft') return true;
  return !!userId && ownerIdOf(blog) === String(userId);
}

// Converts a blog document into the JSON the frontend uses
function toCard(blog, userId) {
  const author = blog.authorId && blog.authorId.name ? blog.authorId : null;
  const obj = blog.toJSON();
  const likes = (blog.likes || []).map((id) => id.toString());

  obj.authorId = author ? author._id.toString() : String(blog.authorId);
  obj.authorName = author ? author.name : blog.authorName;
  obj.status = blog.status || 'published';
  obj.publishedAt = (blog.publishedAt || blog.createdAt || new Date()).toISOString();
  obj.views = blog.views || 0;
  obj.likesCount = likes.length;
  obj.likedByMe = !!userId && likes.includes(String(userId));
  return obj;
}

const withAuthor = (query) => query.populate('authorId', 'name');

// Validates the fields. Drafts only need a title, publishing needs everything.
function validateBlog(body, isDraft) {
  const { title, content, category, featuredImage } = body;
  if (!title || !String(title).trim()) return 'Title is required';
  if (!isDraft) {
    if (!content || !String(content).trim()) return 'Content is required to publish';
    if (!CATEGORIES.includes(category)) return 'Please select a valid category';
  }
  if (featuredImage && !/^data:image\/(png|jpeg|jpg|gif|webp);base64,/.test(featuredImage))
    return 'Featured image must be a PNG, JPG, GIF or WebP file';
  if (featuredImage && featuredImage.length > 3 * 1024 * 1024)
    return 'Featured image is too large (max 2 MB)';
  return null;
}

// GET /api/blogs?category=Technology  (public: published blogs only)
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { status: { $ne: 'draft' } };
    if (category && category !== 'All') filter.category = category;
    const blogs = await withAuthor(Blog.find(filter).sort({ createdAt: -1 }));
    const userId = optionalUserId(req);
    res.json(blogs.map((b) => toCard(b, userId)));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load blogs' });
  }
});

// GET /api/blogs/mine  (logged-in user's blogs, including their drafts)
// Must stay above "/:id", otherwise "mine" is read as an id
router.get('/mine', auth, async (req, res) => {
  try {
    const blogs = await withAuthor(Blog.find({ authorId: req.user.id }).sort({ createdAt: -1 }));
    res.json(blogs.map((b) => toCard(b, req.user.id)));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load your blogs' });
  }
});

// GET /api/blogs/:id  (public, drafts only for the owner)
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });
    const userId = optionalUserId(req);
    const blog = await withAuthor(Blog.findById(req.params.id));
    if (!blog || !canView(blog, userId)) return res.status(404).json({ message: 'Blog not found' });
    res.json(toCard(blog, userId));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load blog' });
  }
});

// POST /api/blogs/:id/view  (public: adds one view to a published blog)
router.post('/:id/view', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });
    const blog = await Blog.findById(req.params.id);
    if (!blog || !canView(blog, optionalUserId(req)))
      return res.status(404).json({ message: 'Blog not found' });
    blog.views = (blog.views || 0) + 1;
    await blog.save();
    res.json({ views: blog.views });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not count view' });
  }
});

// POST /api/blogs/:id/like  (logged-in users: toggles like)
router.post('/:id/like', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });
    const blog = await Blog.findById(req.params.id);
    if (!blog || !canView(blog, req.user.id)) return res.status(404).json({ message: 'Blog not found' });

    const uid = new mongoose.Types.ObjectId(req.user.id);
    const alreadyLiked = blog.likes.some((id) => id.equals(uid));
    if (alreadyLiked) blog.likes.pull(uid);
    else blog.likes.push(uid);
    await blog.save();

        if (!alreadyLiked) await notifyOwner(blog, 'like', req.user);
    res.json({ likesCount: blog.likes.length, likedByMe: !alreadyLiked, views: blog.views || 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not update like' });
  }
});

// Loads a blog and checks the caller may see it (used by comment routes)
async function findVisibleBlog(id, userId) {
  if (!mongoose.isValidObjectId(id)) return null;
  const blog = await Blog.findById(id);
  return blog && canView(blog, userId) ? blog : null;
}

// GET /api/blogs/:id/comments  (public)
router.get('/:id/comments', async (req, res) => {
  try {
    const blog = await findVisibleBlog(req.params.id, optionalUserId(req));
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    const comments = await Comment.find({ blogId: blog._id }).sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load comments' });
  }
});

// POST /api/blogs/:id/comments  (logged-in users)
router.post('/:id/comments', auth, async (req, res) => {
  try {
    const blog = await findVisibleBlog(req.params.id, req.user.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    const text = String(req.body.text || '').trim();
    if (!text) return res.status(400).json({ message: 'Comment cannot be empty' });
    if (text.length > 500) return res.status(400).json({ message: 'Comment must be 500 characters or less' });

    const comment = await Comment.create({
      blogId: blog._id,
      authorId: req.user.id,
      authorName: req.user.name,
      text,
    });

        await notifyOwner(blog, 'comment', req.user);
    res.status(201).json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not post comment' });
  }
});

// DELETE /api/blogs/:id/comments/:commentId  (only the comment's author)
router.delete('/:id/comments/:commentId', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.commentId))
      return res.status(404).json({ message: 'Comment not found' });
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.authorId.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not allowed' });
    await comment.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not delete comment' });
  }
});

// POST /api/blogs  (create: status "draft" or "published")
router.post('/', auth, async (req, res) => {
  try {
    const isDraft = req.body.status === 'draft';
    const error = validateBlog(req.body, isDraft);
    if (error) return res.status(400).json({ message: error });

    const { title, content, category, featuredImage } = req.body;
    const blog = await Blog.create({
      title: String(title).trim(),
      content: String(content || '').trim(),
      category: CATEGORIES.includes(category) ? category : 'Other',
      featuredImage: featuredImage || '',
      status: isDraft ? 'draft' : 'published',
      publishedAt: isDraft ? null : new Date(),
      authorId: req.user.id,
      authorName: req.user.name,
    });
    const created = await withAuthor(Blog.findById(blog._id));
    res.status(201).json(toCard(created, req.user.id));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not create blog' });
  }
});

// PUT /api/blogs/:id  (only the owner; can also switch between draft and published)
router.put('/:id', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });

    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (ownerIdOf(blog) !== req.user.id)
      return res.status(403).json({ message: 'Not allowed' });

    const isDraft = req.body.status === 'draft';
    const error = validateBlog(req.body, isDraft);
    if (error) return res.status(400).json({ message: error });

    const { title, content, category, featuredImage } = req.body;
    blog.title = String(title).trim();
    blog.content = String(content || '').trim();
    blog.category = CATEGORIES.includes(category) ? category : 'Other';
    if (!isDraft && blog.status === 'draft') blog.publishedAt = new Date();
    if (!isDraft && !blog.publishedAt) blog.publishedAt = blog.createdAt || new Date();
    blog.status = isDraft ? 'draft' : 'published';
    if (featuredImage !== undefined) blog.featuredImage = featuredImage;

    await blog.save();
    const updated = await withAuthor(Blog.findById(blog._id));
    res.json(toCard(updated, req.user.id));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not update blog' });
  }
});

// DELETE /api/blogs/:id  (only the owner; also removes its comments)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(404).json({ message: 'Blog not found' });
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (ownerIdOf(blog) !== req.user.id)
      return res.status(403).json({ message: 'Not allowed' });

    await Comment.deleteMany({ blogId: blog._id });
    await blog.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not delete blog' });
  }
});

// GET /api/blogs/notifications/mine  (logged-in user's notifications, newest first)
// Must stay above "/:id" routes, so it is placed here with the other specific paths
router.get('/notifications/mine', auth, async (req, res) => {
  try {
    const items = await Notification.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(20);
    const unread = await Notification.countDocuments({ userId: req.user.id, read: false });
    res.json({ unread, items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load notifications' });
  }
});

// POST /api/blogs/notifications/read  (mark all as read)
router.post('/notifications/read', auth, async (req, res) => {
  try {
    await Notification.updateMany({ userId: req.user.id, read: false }, { read: true });
    res.json({ message: 'Marked as read' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not update notifications' });
  }
});

module.exports = router;