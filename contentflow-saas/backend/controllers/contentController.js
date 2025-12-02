import Content from '../models/Content.js';
import { validationResult } from 'express-validator';

export const getContent = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      platform, 
      search 
    } = req.query;

    const filter = { userId: req.user.id };
    
    if (status) filter.status = status;
    if (platform) filter.platform = platform;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    const content = await Content.find(filter)
      .sort({ scheduleDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Content.countDocuments(filter);

    res.json({
      success: true,
      data: content,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching content'
    });
  }
};

export const createContent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, content, platform, scheduleDate, tags, media } = req.body;

    const newContent = await Content.create({
      title,
      content,
      platform,
      scheduleDate,
      tags,
      media,
      userId: req.user.id
    });

    res.status(201).json({
      success: true,
      message: 'Content created successfully',
      data: newContent
    });
  } catch (error) {
    console.error('Create content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating content'
    });
  }
};

export const updateContent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const content = await Content.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }

    const updatedContent = await Content.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Content updated successfully',
      data: updatedContent
    });
  } catch (error) {
    console.error('Update content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating content'
    });
  }
};

export const deleteContent = async (req, res) => {
  try {
    const content = await Content.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }

    await Content.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Content deleted successfully'
    });
  } catch (error) {
    console.error('Delete content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting content'
    });
  }
};

export const getContentStats = async (req, res) => {
  try {
    const stats = await Content.getUserStats(req.user.id);
    
    const totalContent = await Content.countDocuments({ userId: req.user.id });
    const scheduledContent = await Content.countDocuments({ 
      userId: req.user.id, 
      status: 'scheduled' 
    });
    
    res.json({
      success: true,
      data: {
        byStatus: stats,
        total: totalContent,
        scheduled: scheduledContent
      }
    });
  } catch (error) {
    console.error('Get content stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching content statistics'
    });
  }
};

export const publishContent = async (req, res) => {
  try {
    const content = await Content.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }

    // Simulate publishing process
    if (content.status === 'draft' || content.status === 'scheduled') {
      // In a real application, this would integrate with social media APIs
      await content.updateStatus('published');
      
      res.json({
        success: true,
        message: 'Content published successfully',
        data: content
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Content cannot be published in its current state'
      });
    }
  } catch (error) {
    console.error('Publish content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while publishing content'
    });
  }
};