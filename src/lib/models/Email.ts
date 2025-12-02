import mongoose, { Schema, Document } from 'mongoose';

export interface IEmail extends Document {
  userId: mongoose.Types.ObjectId;
  to: string;
  subject: string;
  trackingLink: string;
  scheduledDate?: Date;
  sentAt?: Date;
  status: 'pending' | 'sent' | 'scheduled';
  createdAt: Date;
}

const EmailSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    to: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    trackingLink: {
      type: String,
      required: true,
    },
    scheduledDate: {
      type: Date,
    },
    sentAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['pending', 'sent', 'scheduled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Email || mongoose.model<IEmail>('Email', EmailSchema);

