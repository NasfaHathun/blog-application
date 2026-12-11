const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    blogId: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true, index: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    text: { type: String, required: true, trim: true, maxlength: 500 },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        ret.blogId = ret.blogId.toString();
        ret.authorId = ret.authorId.toString();
        ret.createdAt = ret.createdAt.toISOString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
      },
    },
  }
);

module.exports = mongoose.model('Comment', commentSchema);