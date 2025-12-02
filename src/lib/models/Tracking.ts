import mongoose, { Schema, Document } from 'mongoose';

export interface ITracking extends Document {
  userId: mongoose.Types.ObjectId;
  ipAddress: string;
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
  region?: string;
  userAgent?: string;
  clickedAt: Date;
  trackingLink: string;
}

const TrackingSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ipAddress: {
      type: String,
      required: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    city: {
      type: String,
    },
    country: {
      type: String,
    },
    region: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    clickedAt: {
      type: Date,
      default: Date.now,
    },
    trackingLink: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Tracking || mongoose.model<ITracking>('Tracking', TrackingSchema);

