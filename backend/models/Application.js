import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Job',
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  resumeUrl: { type: String, required: true },
  coverLetter: { type: String },
  status: { type: String, enum: ['Pending', 'Reviewed', 'Interviewing', 'Rejected'], default: 'Pending' }
}, {
  timestamps: true,
});

const Application = mongoose.model('Application', applicationSchema);
export default Application;
