import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import Tracking from '@/lib/models/Tracking';
import Email from '@/lib/models/Email';
import { verifyToken } from '@/lib/utils/jwt';

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    await connectDB();

    // Get total counts
    const totalUsers = await User.countDocuments();
    const totalTrackings = await Tracking.countDocuments();
    const totalEmails = await Email.countDocuments();
    const sentEmails = await Email.countDocuments({ status: 'sent' });

    // Get tracking data for last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentTrackings = await Tracking.find({
      clickedAt: { $gte: thirtyDaysAgo },
    }).sort({ clickedAt: 1 });

    // Group by date
    const trackingByDate: Record<string, number> = {};
    recentTrackings.forEach((tracking) => {
      const date = new Date(tracking.clickedAt).toISOString().split('T')[0];
      trackingByDate[date] = (trackingByDate[date] || 0) + 1;
    });

    // Get user activity (users with most trackings)
    const userActivity = await Tracking.aggregate([
      {
        $group: {
          _id: '$userId',
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      {
        $unwind: '$user',
      },
      {
        $project: {
          userId: '$_id',
          userName: '$user.name',
          count: 1,
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $limit: 10,
      },
    ]);

    // Get country distribution
    const countryDistribution = await Tracking.aggregate([
      {
        $group: {
          _id: '$country',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        totalUsers,
        totalTrackings,
        totalEmails,
        sentEmails,
        trackingByDate,
        userActivity,
        countryDistribution,
      },
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

