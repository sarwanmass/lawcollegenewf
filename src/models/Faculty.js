import mongoose from 'mongoose';

const FacultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  qualifications: { type: String, required: true },
  department: { type: String, default: 'Law' },
  imageUrl: { type: String, required: true }, 
  bio: { type: String },
}, { timestamps: true });

export default mongoose.models.Faculty || mongoose.model('Faculty', FacultySchema);
