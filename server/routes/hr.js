const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Worker = require('../models/Worker');
const Company = require('../models/Company');
const Rating = require('../models/Rating');

// 1. POST /api/hr/rate/:workerId (auth)
router.post('/rate/:workerId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') {
      return res.status(403).json({ message: 'Access denied: not an HR user' });
    }

    const { workerId } = req.params;
    const { scores, recommendation, feedback } = req.body;

    // Validate scores are present
    if (!scores || typeof scores !== 'object') {
      return res.status(400).json({ message: 'Rating scores are required' });
    }

    const categories = ['communication', 'teamwork', 'punctuality', 'leadership', 'problemSolving', 'workQuality'];
    for (const cat of categories) {
      const score = Number(scores[cat]);
      if (isNaN(score) || score < 1 || score > 5) {
        return res.status(400).json({ message: `Invalid score for ${cat}. Must be between 1 and 5` });
      }
    }

    // Find HR company details
    const hrCompany = await Company.findById(req.user.id);
    if (!hrCompany) {
      return res.status(404).json({ message: 'HR account not found' });
    }

    // Find worker details
    const worker = await Worker.findById(workerId);
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found' });
    }

    // Create and save new rating
    const rating = new Rating({
      workerId: worker._id,
      hrId: hrCompany._id,
      companyName: hrCompany.companyName,
      scores: {
        communication: Number(scores.communication),
        teamwork: Number(scores.teamwork),
        punctuality: Number(scores.punctuality),
        leadership: Number(scores.leadership),
        problemSolving: Number(scores.problemSolving),
        workQuality: Number(scores.workQuality),
      },
      recommendation,
      feedback,
      workerRole: worker.role,
    });

    await rating.save();

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while submitting rating' });
  }
});

// 2. GET /api/hr/search (auth)
// Note: This endpoint is used by HR to find a worker to rate
router.get('/search', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') {
      return res.status(403).json({ message: 'Access denied: not an HR user' });
    }

    const { name } = req.query;
    if (!name) {
      return res.json([]);
    }

    const workers = await Worker.find({
      name: { $regex: name, $options: 'i' },
    }).select('-password');

    res.json(workers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error searching workers' });
  }
});

// 3. GET /api/hr/ratings (auth)
// Note: This helper endpoint is useful for the HR dashboard to show history
router.get('/ratings', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') {
      return res.status(403).json({ message: 'Access denied: not an HR user' });
    }

    const ratings = await Rating.find({ hrId: req.user.id })
      .populate('workerId', 'name email role')
      .sort({ createdAt: -1 });

    res.json(ratings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching HR ratings history' });
  }
});

module.exports = router;
