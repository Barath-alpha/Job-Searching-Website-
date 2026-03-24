import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  description: { type: String, required: true },
  responsibilities: { type: String },
  requirements: [{ type: String }],
  salary: { type: String },
  location: { type: String, required: true },
  jobType: { type: String, required: true, default: 'Full-time' }, // Full-time, Part-time, Remote
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  applicants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
  }]
}, {
  timestamps: true,
});

const Job = mongoose.model('Job', jobSchema);
export default Job;
