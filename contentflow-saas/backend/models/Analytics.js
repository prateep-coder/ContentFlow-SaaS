import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  platform: {
    type: String,
    enum: ['twitter', 'linkedin', 'facebook', 'instagram', 'youtube', 'tiktok', 'all'],
    required: true
  },
  metrics: {
    postsPublished: { type: Number, default: 0 },
    totalViews: { type: Number, default: 0 },
    totalLikes: { type: Number, default: 0 },
    totalShares: { type: Number, default: 0 },
    totalComments: { type: Number, default: 0 },
    totalEngagement: { type: Number, default: 0 },
    followerGrowth: { type: Number, default: 0 }
  },
  topPerformingContent: [{
    contentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Content'
    },
    title: String,
    engagementRate: Number,
    views: Number
  }]
}, {
  timestamps: true
});

// Compound index for efficient queries
analyticsSchema.index({ userId: 1, date: -1 });
analyticsSchema.index({ userId: 1, platform: 1, date: -1 });

// Virtual for engagement rate
analyticsSchema.virtual('engagementRate').get(function() {
  const totalInteractions = this.metrics.totalLikes + this.metrics.totalShares + this.metrics.totalComments;
  return this.metrics.totalViews > 0 ? (totalInteractions / this.metrics.totalViews) * 100 : 0;
});

// Static method to get analytics summary
analyticsSchema.statics.getSummary = async function(userId, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return this.aggregate([
    {
      $match: {
        userId: mongoose.Types.ObjectId(userId),
        date: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: '$platform',
        totalViews: { $sum: '$metrics.totalViews' },
        totalLikes: { $sum: '$metrics.totalLikes' },
        totalShares: { $sum: '$metrics.totalShares' },
        totalComments: { $sum: '$metrics.totalComments' },
        totalEngagement: { $sum: '$metrics.totalEngagement' },
        postsPublished: { $sum: '$metrics.postsPublished' },
        followerGrowth: { $sum: '$metrics.followerGrowth' }
      }
    }
  ]);
};

export default mongoose.model('Analytics', analyticsSchema);