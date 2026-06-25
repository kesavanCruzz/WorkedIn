const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Worker = require('../models/Worker');
const Company = require('../models/Company');

const JWT_SECRET = process.env.JWT_SECRET || 'workverify123';

// Helper function to generate JWT
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, JWT_SECRET, { expiresIn: '7d' });
};

// 1. Worker Register
router.post('/worker/register', async (req, res) => {
  try {
    const { name, email, password, role, bio, skills } = req.body;

    // Check if worker already exists
    const existingWorker = await Worker.findOne({ email });
    if (existingWorker) {
      return res.status(400).json({ message: 'Email already registered as a worker' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Parse skills if passed as comma separated string or array
    let skillsArray = [];
    if (skills) {
      skillsArray = Array.isArray(skills)
        ? skills
        : skills.split(',').map((s) => s.trim()).filter((s) => s.length > 0);
    }

    // Create worker
    const worker = new Worker({
      name,
      email,
      password: hashedPassword,
      role: role || 'employee',
      bio: bio || '',
      skills: skillsArray,
      isOpenToWork: true,
    });

    await worker.save();

    const token = generateToken(worker._id, 'worker');

    res.status(201).json({
      token,
      user: {
        id: worker._id,
        name: worker.name,
        email: worker.email,
        role: 'worker',
        workerRole: worker.role,
        bio: worker.bio,
        skills: worker.skills,
        isOpenToWork: worker.isOpenToWork,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during worker registration' });
  }
});

// 2. Worker Login
router.post('/worker/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const worker = await Worker.findOne({ email });
    if (!worker) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, worker.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(worker._id, 'worker');

    res.json({
      token,
      user: {
        id: worker._id,
        name: worker.name,
        email: worker.email,
        role: 'worker',
        workerRole: worker.role,
        bio: worker.bio,
        skills: worker.skills,
        isOpenToWork: worker.isOpenToWork,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during worker login' });
  }
});

// 3. HR Register
router.post('/hr/register', async (req, res) => {
  try {
    const { hrName, email, password, companyName } = req.body;

    // Check if company exists
    const existingCompany = await Company.findOne({ email });
    if (existingCompany) {
      return res.status(400).json({ message: 'Email already registered as HR' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create Company
    const company = new Company({
      hrName,
      email,
      password: hashedPassword,
      companyName,
    });

    await company.save();

    const token = generateToken(company._id, 'hr');

    res.status(201).json({
      token,
      user: {
        id: company._id,
        name: company.hrName,
        email: company.email,
        role: 'hr',
        companyName: company.companyName,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during HR registration' });
  }
});

// 4. HR Login
router.post('/hr/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });
    if (!company) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, company.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(company._id, 'hr');

    res.json({
      token,
      user: {
        id: company._id,
        name: company.hrName,
        email: company.email,
        role: 'hr',
        companyName: company.companyName,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during HR login' });
  }
});

module.exports = router;
