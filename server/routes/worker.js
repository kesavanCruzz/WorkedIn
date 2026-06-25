const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Worker = require('../models/Worker');
const Rating = require('../models/Rating');

// 1. GET /api/worker/dashboard (auth)
router.get('/dashboard', auth, async (req, res) => {
  try {
    // Check if worker
    if (req.user.role !== 'worker') {
      return res.status(403).json({ message: 'Access denied: not a worker' });
    }

    const worker = await Worker.findById(req.user.id).select('-password');
    if (!worker) {
      return res.status(404).json({ message: 'Worker profile not found' });
    }

    const ratings = await Rating.find({ workerId: req.user.id }).sort({ createdAt: -1 });

    res.json({
      worker,
      ratings,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching worker dashboard' });
  }
});

// 2. PUT /api/worker/update (auth)
router.put('/update', auth, async (req, res) => {
  try {
    // Check if worker
    if (req.user.role !== 'worker') {
      return res.status(403).json({ message: 'Access denied: not a worker' });
    }

    const { bio, skills, isOpenToWork } = req.body;

    const worker = await Worker.findById(req.user.id);
    if (!worker) {
      return res.status(404).json({ message: 'Worker profile not found' });
    }

    // Update fields
    if (bio !== undefined) worker.bio = bio;
    if (isOpenToWork !== undefined) worker.isOpenToWork = isOpenToWork;
    if (skills !== undefined) {
      worker.skills = Array.isArray(skills)
        ? skills
        : skills.split(',').map((s) => s.trim()).filter((s) => s.length > 0);
    }

    await worker.save();

    // Remove password field
    const workerResponse = worker.toObject();
    delete workerResponse.password;

    res.json({
      message: 'Worker profile updated successfully',
      worker: workerResponse,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating worker profile' });
  }
});

module.exports = router;
