const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: { type: String, default: 'Other' },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    featuredImage: { type: String, default: '' },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        ret.authorId = ret.authorId.toString();
        ret.createdAt = ret.createdAt.toISOString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
      },
    },
  }
);

module.exports = mongoose.model('Blog', blogSchema);