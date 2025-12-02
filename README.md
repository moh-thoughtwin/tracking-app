# Tracking App

A comprehensive user tracking application built with Next.js, MongoDB, and modern web technologies.

## Features

- 🔐 **Authentication**: Login and registration with MongoDB
- 👥 **User Management**: Create, view, edit, and list users
- 📧 **Email Tracking**: Send tracking links via email (immediate or scheduled)
- 📍 **IP Geolocation**: Track user locations when they click tracking links
- 🗺️ **Interactive Map**: Visualize user locations on a map
- 📊 **Dashboard**: Charts and graphs showing user activity
- 🌓 **Theme Toggle**: Light and dark mode support
- 📝 **Rich Text Editor**: Content creation with Quill editor
- 📱 **Phone Input**: Country-based phone number input

## Tech Stack

- **Framework**: Next.js 16
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Styling**: Tailwind CSS + SCSS
- **Maps**: React Leaflet
- **Charts**: Recharts
- **Email**: Nodemailer
- **Text Editor**: React Quill
- **Phone Input**: React Phone Input 2

## Prerequisites

- Node.js 18+ (Note: Next.js 16 requires Node 20.9.0+, but the app should work with Node 18)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd traking-app
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Create a `.env.local` file in the root directory:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/tracking-app

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# IP Geolocation API (optional)
IP_API_KEY=your-ip-api-key-optional
```

4. Start MongoDB (if running locally):
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# Or use MongoDB Atlas (cloud)
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Email Setup

For Gmail:
1. Enable 2-Step Verification
2. Generate an App Password: [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Use the app password in `EMAIL_PASS`

For other email providers, update `EMAIL_HOST` and `EMAIL_PORT` accordingly.

## Project Structure

```
src/
├── app/
│   ├── api/              # API routes
│   ├── dashboard/        # Dashboard pages
│   ├── login/            # Login page
│   └── track/            # Tracking link handler
├── components/           # React components
├── contexts/             # React contexts (Auth, Theme)
├── lib/
│   ├── models/           # MongoDB models
│   ├── services/         # Business logic services
│   └── utils/            # Utility functions
└── styles/               # SCSS styles
```

## API Routes

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/users` - List all users
- `POST /api/users` - Create a new user
- `GET /api/users/[id]` - Get user by ID
- `PUT /api/users/[id]` - Update user
- `DELETE /api/users/[id]` - Delete user
- `POST /api/users/[id]/send-email` - Send tracking email
- `GET /api/track/[id]` - Track link click (captures IP and location)
- `GET /api/tracking` - Get all tracking data
- `GET /api/dashboard/stats` - Get dashboard statistics

## Database Schema

### User
- name (required)
- phone (optional)
- email (optional)
- address (optional)
- content (optional, rich text)
- country (optional)

### Tracking
- userId (reference to User)
- ipAddress
- latitude
- longitude
- city
- country
- region
- userAgent
- clickedAt
- trackingLink

### Email
- userId (reference to User)
- to
- subject
- trackingLink
- scheduledDate (optional)
- sentAt (optional)
- status (pending/sent/scheduled)

### Auth
- email (unique)
- password (hashed)
- name

## Usage

1. **Register/Login**: Create an account or login
2. **Create User**: Add a new user with optional fields
3. **Send Email**: Choose immediate or scheduled email sending
4. **Track Clicks**: When users click the tracking link, their location is captured
5. **View Map**: See all tracked locations on an interactive map
6. **Dashboard**: View statistics and charts

## Features in Detail

### User Creation
- Name is mandatory
- Phone number with country selection
- Email, address, and rich text content are optional
- After creation, choose to send email immediately or schedule it

### Email Tracking
- Each user gets a unique tracking link
- When clicked, the system captures:
  - IP address
  - Geographic location (latitude/longitude)
  - City, country, region
  - User agent
  - Timestamp

### Dashboard
- Total users count
- Total trackings count
- Email statistics
- Activity charts (last 30 days)
- Country distribution
- Top user activity

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Notes

- The app uses `--legacy-peer-deps` due to React 19 compatibility with some packages
- IP geolocation uses ipapi.co (free tier available)
- Map uses OpenStreetMap tiles (free)
- Dark mode preference is saved in localStorage

## Troubleshooting

1. **MongoDB Connection Error**: Ensure MongoDB is running and `MONGODB_URI` is correct
2. **Email Not Sending**: Check email credentials and app password
3. **Map Not Loading**: Check browser console for CORS or API errors
4. **Build Errors**: Try deleting `node_modules` and `.next`, then reinstall

## License

MIT
