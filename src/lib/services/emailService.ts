import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendTrackingEmail(
  to: string,
  trackingLink: string,
  userName?: string
): Promise<void> {
  const subject = userName ? `Tracking Link for ${userName}` : 'Your Tracking Link';
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #4CAF50;">Tracking Link</h2>
          <p>Hello${userName ? ` ${userName}` : ''},</p>
          <p>Please click on the link below to access your content:</p>
          <p style="margin: 20px 0;">
            <a href="${trackingLink}" 
               style="display: inline-block; padding: 12px 24px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px;">
              Click Here
            </a>
          </p>
          <p style="color: #666; font-size: 12px;">
            Or copy and paste this link: ${trackingLink}
          </p>
        </div>
      </body>
    </html>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    html,
  });
}

export async function verifyEmailConfig(): Promise<boolean> {
  try {
    await transporter.verify();
    return true;
  } catch (error) {
    console.error('Email configuration error:', error);
    return false;
  }
}

