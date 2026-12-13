const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['like', 'comment'], required: true },
    blogId: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
    blogTitle: { type: String, default: '' },
    actorName: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        ret.blogId = ret.blogId.toString();
        ret.createdAt = new Date(ret.createdAt).toISOString();
        delete ret._id;
        delete ret.__v;
        delete ret.userId;
        delete ret.updatedAt;
      },
    },
  }
);

module.exports = mongoose.model('Notification', notificationSchema);