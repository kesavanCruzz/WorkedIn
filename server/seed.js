require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Worker = require('./models/Worker');
const Company = require('./models/Company');
const Rating = require('./models/Rating');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/workverify';

const seedDB = async (closeConnection = true) => {
  try {
    // Check if we are already connected to mongoose, if not connect
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(MONGO_URI);
      console.log('Connected to MongoDB for seeding...');
    }

    // Clear existing data
    await Worker.deleteMany({});
    await Company.deleteMany({});
    await Rating.deleteMany({});
    console.log('Cleared existing database entries.');

    // Passwords for seeded users
    const workerPassword = await bcrypt.hash('worker123', 10);
    const hrPassword = await bcrypt.hash('hr12345', 10);

    // Create 2 Workers
    const worker1 = new Worker({
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: workerPassword,
      role: 'employee',
      bio: 'Senior Software Engineer with 5 years of experience in React and Node.js. Passionate about building scalable applications.',
      skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'CSS'],
      isOpenToWork: true,
    });

    const worker2 = new Worker({
      name: 'Bob Smith',
      email: 'bob@example.com',
      password: workerPassword,
      role: 'intern',
      bio: 'Computer Science student and junior developer. Eager to learn and contribute to open-source projects.',
      skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'Git'],
      isOpenToWork: true,
    });

    await worker1.save();
    await worker2.save();
    console.log('Created 2 Workers.');

    // Create 1 HR (Company)
    const company = new Company({
      hrName: 'Sarah Jenkins',
      email: 'sarah@acme.com',
      password: hrPassword,
      companyName: 'Acme Corporation',
    });

    await company.save();
    console.log('Created HR account.');

    // Create 3 Ratings
    const rating1 = new Rating({
      workerId: worker1._id,
      hrId: company._id,
      companyName: 'Acme Corporation',
      scores: {
        communication: 5,
        teamwork: 4,
        punctuality: 5,
        leadership: 4,
        problemSolving: 5,
        workQuality: 5,
      },
      recommendation: 'recommend',
      feedback: 'Alice was a stellar employee. She led several key frontend migrations and was extremely reliable.',
      workerRole: 'employee',
    });

    const rating2 = new Rating({
      workerId: worker1._id,
      hrId: company._id,
      companyName: 'Globex Corp',
      scores: {
        communication: 4,
        teamwork: 4,
        punctuality: 4,
        leadership: 3,
        problemSolving: 4,
        workQuality: 4,
      },
      recommendation: 'recommend',
      feedback: 'Alice worked with us as a contract developer. Good team player, solid coding skills, completed work on schedule.',
      workerRole: 'employee',
    });

    const rating3 = new Rating({
      workerId: worker2._id,
      hrId: company._id,
      companyName: 'Acme Corporation',
      scores: {
        communication: 4,
        teamwork: 5,
        punctuality: 3,
        leadership: 2,
        problemSolving: 4,
        workQuality: 4,
      },
      recommendation: 'neutral',
      feedback: 'Bob completed a 3-month internship with us. He is eager to learn and works very well in teams, though needs to work a bit on punctuality.',
      workerRole: 'intern',
    });

    await rating1.save();
    await rating2.save();
    await rating3.save();
    console.log('Created 3 sample ratings.');

    console.log('Seeded!');
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    if (closeConnection) {
      mongoose.connection.close();
    }
  }
};

if (require.main === module) {
  seedDB(true);
}

module.exports = seedDB;
