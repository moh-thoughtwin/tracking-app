import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import Tracking from '@/lib/models/Tracking';
import { getClientIP, getIPLocation } from '@/lib/services/ipService';

type ParamsContext = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, context: ParamsContext) {
  const { id } = await context.params;

  try {
    await connectDB();

    if (!id) {
      return NextResponse.json({ error: 'Missing identifier' }, { status: 400 });
    }

    const identifier = id.trim();
    let user = null;

    if (mongoose.Types.ObjectId.isValid(identifier)) {
      user = await User.findById(identifier).select('name email phone address content country createdAt updatedAt');
    }

    if (!user) {
      user = await User.findOne({
        $or: [{ phone: identifier }, { email: identifier }],
      }).select('name email phone address content country createdAt updatedAt');
    }

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const ipAddress = getClientIP(request);
    console.log("currently testing ip>>>>", ipAddress);
    const userAgent = request.headers.get('user-agent') || 'Unknown';
    const location = await getIPLocation(ipAddress);

    const canonicalId = user._id.toString();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const trackingLink = `${appUrl}/track/${canonicalId}`;

    const latitude = location?.latitude ?? 0;
    const longitude = location?.longitude ?? 0;

    const trackingRecord = await Tracking.create({  
      userId: user._id,
      ipAddress,
      latitude,
      longitude,
      city: location?.city,
      country: location?.country,
      region: location?.region,
      userAgent,
      trackingLink,
    });

    return NextResponse.json({
      success: true,
      user,
      tracking: {
        _id: trackingRecord._id,
        latitude,
        longitude,
        city: location?.city ?? null,
        country: location?.country ?? null,
        region: location?.region ?? null,
        ipAddress,
        userAgent,
        clickedAt: trackingRecord.clickedAt,
      },
      trackingLink,
    });
  } catch (error) {
    console.error('Tracking error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

