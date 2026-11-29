import mongoose from 'mongoose'

const contactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 254 },
  subject: { type: String, required: true, maxlength: 150 },
  message: { type: String, required: true, maxlength: 5000 },
  notificationStatus: {
    type: String,
    enum: ['pending', 'sent', 'failed', 'not_configured'],
    required: true,
  },
}, { timestamps: true })

export default mongoose.models.ContactMessage
  || mongoose.model('ContactMessage', contactMessageSchema)
