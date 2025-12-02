import express from 'express';
import { protect } from '../middleware/auth.js';
import Analytics from '../models/Analytics.js';

const router = express.Router();

router.use(protect);

// Get analytics summary
router.get('/', async (req, res) => {
  try {
    const { period = '30d' } = req.query;
    
    const summary = await Analytics.getSummary(req.user.id, parseInt(period));
    
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching analytics'
    });
  }
});

// Get platform-specific analytics
router.get('/platform/:platform', async (req, res) => {
  try {
    const { platform } = req.params;
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const analytics = await Analytics.find({
      userId: req.user.id,
      platform: platform,
      date: { $gte: startDate }
    }).sort({ date: 1 });
    
    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    console.error('Get platform analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching platform analytics'
    });
  }
});

// Create analytics data (for testing)
router.post('/', async (req, res) => {
  try {
    const { platform, metrics } = req.body;
    
    const analytics = await Analytics.create({
      userId: req.user.id,
      platform,
      metrics,
      date: new Date()
    });
    
    res.status(201).json({
      success: true,
      data: analytics
    });
  } catch (error) {
    console.error('Create analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating analytics'
    });
  }
});

export default router;