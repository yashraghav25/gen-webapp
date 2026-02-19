import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
  accountType: {
    type: String,
    enum: ['Company', 'Personal'],
    required: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email address'],
  },
  name: {
    type: String,
    required: [true, 'Please provide a name'],
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Contact || mongoose.model('Contact', ContactSchema);
