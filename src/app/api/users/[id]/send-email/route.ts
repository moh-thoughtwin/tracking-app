import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import Email from '@/lib/models/Email';
import { verifyToken } from '@/lib/utils/jwt';
import { sendTrackingEmail } from '@/lib/services/emailService';

export async function POST(
  request: NextRequest,
//   { params }: { params: { id: string } }
    context : { params : Promise<{ id : string}>}
) {
    const {id} = await context.params;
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
    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (!user.email) {
      return NextResponse.json(
        { error: 'User email is required' },
        { status: 400 }
      );
    }

    const { sendType, scheduledDate } = await request.json();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const trackingLink = `${appUrl}/track/${id}`;

    if (sendType === 'immediate') {
      // Send email immediately
      await sendTrackingEmail(user.email, trackingLink, user.name);
      
      await Email.create({
        userId: user._id,
        to: user.email,
        subject: `Tracking Link for ${user.name}`,
        trackingLink,
        sentAt: new Date(),
        status: 'sent',
      });

      return NextResponse.json({
        success: true,
        message: 'Email sent successfully',
      });
    } else if (sendType === 'scheduled' && scheduledDate) {
      // Schedule email
      await Email.create({
        userId: user._id,
        to: user.email,
        subject: `Tracking Link for ${user.name}`,
        trackingLink,
        scheduledDate: new Date(scheduledDate),
        status: 'scheduled',
      });

      return NextResponse.json({
        success: true,
        message: 'Email scheduled successfully',
      });
    } else {
      return NextResponse.json(
        { error: 'Invalid send type or missing scheduled date' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Send email error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

