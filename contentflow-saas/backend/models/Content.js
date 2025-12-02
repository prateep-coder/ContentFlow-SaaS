import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    maxlength: [5000, 'Content cannot be more than 5000 characters']
  },
  platform: {
    type: String,
    enum: ['twitter', 'linkedin', 'facebook', 'instagram', 'youtube', 'tiktok'],
    required: [true, 'Platform is required']
  },
  scheduleDate: {
    type: Date,
    required: [true, 'Schedule date is required'],
    validate: {
      validator: function(date) {
        return date > new Date();
      },
      message: 'Schedule date must be in the future'
    }
  },
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'published', 'failed'],
    default: 'draft'
  },
  media: [{
    url: String,
    type: {
      type: String,
      enum: ['image', 'video', 'document']
    },
    name: String
  }],
  metrics: {
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
    engagement: { type: Number, default: 0 }
  },
  tags: [String],
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  publishedAt: Date,
  failedReason: String
}, {
  timestamps: true
});

// Indexes for better query performance
contentSchema.index({ userId: 1, scheduleDate: -1 });
contentSchema.index({ platform: 1 });
contentSchema.index({ status: 1 });
contentSchema.index({ tags: 1 });

// Virtual for content engagement rate
contentSchema.virtual('engagementRate').get(function() {
  const totalInteractions = this.metrics.likes + this.metrics.shares + this.metrics.comments;
  return this.metrics.views > 0 ? (totalInteractions / this.metrics.views) * 100 : 0;
});

// Method to update content status
contentSchema.methods.updateStatus = function(status, failedReason = '') {
  this.status = status;
  if (status === 'published') {
    this.publishedAt = new Date();
  } else if (status === 'failed') {
    this.failedReason = failedReason;
  }
  return this.save();
};

// Static method to get content statistics
contentSchema.statics.getUserStats = async function(userId) {
  const stats = await this.aggregate([
    { $match: { userId: mongoose.Types.ObjectId(userId) } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalEngagement: { $sum: '$metrics.engagement' }
      }
    }
  ]);
  
  return stats.reduce((acc, stat) => {
    acc[stat._id] = { count: stat.count, totalEngagement: stat.totalEngagement };
    return acc;
  }, {});
};

export default mongoose.model('Content', contentSchema);