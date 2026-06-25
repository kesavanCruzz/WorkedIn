const express = require('express');
const router = express.Router();
const Worker = require('../models/Worker');
const Rating = require('../models/Rating');

// 1. GET /api/public/explore
// Can pass ?search=xyz to search by name or skill
router.get('/explore', async (req, res) => {
  try {
    const { search } = req.query;
    let filter = {};

    if (search) {
      filter = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { skills: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const workers = await Worker.find(filter).select('-password');

    // Attach average rating to each worker
    const workersWithRating = await Promise.all(
      workers.map(async (worker) => {
        const ratings = await Rating.find({ workerId: worker._id });
        let avgRating = 0;
        if (ratings.length > 0) {
          let totalScore = 0;
          let count = 0;
          ratings.forEach((r) => {
            totalScore +=
              r.scores.communication +
              r.scores.teamwork +
              r.scores.punctuality +
              r.scores.leadership +
              r.scores.problemSolving +
              r.scores.workQuality;
            count += 6;
          });
          avgRating = Number((totalScore / count).toFixed(1));
        }
        return {
          ...worker.toObject(),
          avgRating,
          ratingCount: ratings.length,
        };
      })
    );

    res.json(workersWithRating);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching explore page data' });
  }
});

// 2. GET /api/public/profile/:id
router.get('/profile/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const worker = await Worker.findById(id).select('-password');
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found' });
    }

    const ratings = await Rating.find({ workerId: worker._id }).sort({ createdAt: -1 });

    // Calculate category average scores
    const averageScores = {
      communication: 0,
      teamwork: 0,
      punctuality: 0,
      leadership: 0,
      problemSolving: 0,
      workQuality: 0,
    };

    if (ratings.length > 0) {
      ratings.forEach((r) => {
        averageScores.communication += r.scores.communication;
        averageScores.teamwork += r.scores.teamwork;
        averageScores.punctuality += r.scores.punctuality;
        averageScores.leadership += r.scores.leadership;
        averageScores.problemSolving += r.scores.problemSolving;
        averageScores.workQuality += r.scores.workQuality;
      });

      Object.keys(averageScores).forEach((key) => {
        averageScores[key] = Number((averageScores[key] / ratings.length).toFixed(1));
      });
    }

    // Calculate overall average
    let overallAvg = 0;
    if (ratings.length > 0) {
      const sum = Object.values(averageScores).reduce((a, b) => a + b, 0);
      overallAvg = Number((sum / 6).toFixed(1));
    }

    res.json({
      worker,
      ratings,
      averageScores,
      overallAvg,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching profile data' });
  }
});

module.exports = router;
