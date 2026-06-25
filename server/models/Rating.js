const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema(
  {
    workerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Worker',
      required: true,
    },
    hrId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    scores: {
      communication: { type: Number, required: true, min: 1, max: 5 },
      teamwork: { type: Number, required: true, min: 1, max: 5 },
      punctuality: { type: Number, required: true, min: 1, max: 5 },
      leadership: { type: Number, required: true, min: 1, max: 5 },
      problemSolving: { type: Number, required: true, min: 1, max: 5 },
      workQuality: { type: Number, required: true, min: 1, max: 5 },
    },
    recommendation: {
      type: String,
      enum: ['recommend', 'neutral', 'not_recommend'],
      required: true,
    },
    feedback: {
      type: String,
      required: true,
      trim: true,
    },
    workerRole: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Rating', ratingSchema);
