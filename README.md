# Digital Calendar Application

A comprehensive web-based digital calendar application built with Next.js 15+, TypeScript, and Tailwind CSS. Features event management, multiple calendar views, notifications, and Google Calendar integration capabilities.

## 🌟 Features

### Current Implementation
- **Multi-View Calendar**: Daily, Weekly, and Monthly views
- **Event Management**: Full CRUD operations for activities/events
- **Priority Tagging**: Independent Electoral Commission or Internal Party Activity
- **Search & Filter**: Keyword search with real-time filtering
- **Notifications**: Web-based alerts with customizable timing (1 month to 1 day before)
- **Theme Customization**: Yellow and Blue theme options
- **Responsive Design**: Mobile-first responsive layout
- **Mock Authentication**: Simulated Google login for development
- **Predefined Activities**: 32 pre-seeded electoral commission activities
- **Duplicate Prevention**: Ensures each activity appears only once

### Google Integration Ready
- **Real Google Sign-In**: OAuth 2.0 authentication
- **Google Calendar Sync**: Bi-directional synchronization
- **Secure Token Management**: Automatic token refresh
- **Production Ready**: SSL and security best practices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd digital-calendar
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   The application will be available at `http://localhost:8000`

3. **Login**
   - Use any email/name combination for mock authentication
   - The system will automatically seed 32 predefined electoral activities

## 📱 Usage

### Calendar Views
- **Monthly View**: Overview of all activities in a month
- **Weekly View**: Detailed week-by-week breakdown
- **Daily View**: Hour-by-hour daily schedule

### Managing Activities
1. **Add Activity**: Click "+ New Event" button
2. **Edit Activity**: Click on any existing activity
3. **Delete Activity**: Use the delete button in the activity form
4. **Set Alerts**: Choose from 7 different alert timing options

### Search & Filter
- **Keyword Search**: Search by activity description
- **Priority Filter**: Filter by Independent Electoral Commission or Internal Party Activity
- **Date Range**: Custom date range filtering

### Themes
- **Yellow Theme**: Default electoral commission theme
- **Blue Theme**: Alternative color scheme
- Toggle between themes using the theme button

## 🔧 Technical Architecture

### Tech Stack
- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: React Context API
- **Storage**: Local Storage (development) / API routes
- **Authentication**: Mock (NextAuth ready)
- **Notifications**: Web Notifications API

## 🔐 Google Integration Setup

For production use with real Google authentication and calendar sync:

### 1. Quick Setup
```bash
chmod +x setup-google-integration.sh
./setup-google-integration.sh
```

### 2. Follow Integration Guide
See `GOOGLE_INTEGRATION_GUIDE.md` for complete setup instructions including:
- Google Cloud Console configuration
- OAuth 2.0 setup
- Environment variables
- Code implementation
- Testing procedures

## 🧪 Testing

### API Testing
```bash
# Test event creation
curl -X POST http://localhost:8000/api/events \
  -H "Content-Type: application/json" \
  -d '{"description":"Test Event","startDate":"2025-01-01","endDate":"2025-01-01","startTime":"09:00","endTime":"10:00","priority":"Independent Electoral Commission","alertTimes":["1day"]}'

# Test event retrieval
curl http://localhost:8000/api/events
```

## 📋 Predefined Activities

The application comes with 32 predefined electoral commission activities including:
- Constituency demarcation
- Voter registration drives
- Nomination processes
- Campaign monitoring
- Election day preparations
- Results compilation

Each activity is automatically distributed across a 2-year period (2024-2026) with appropriate timing and priority settings.

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

---

**Note**: This application is currently configured with mock authentication for development. Follow the Google Integration Guide to enable real Google Sign-In and Calendar synchronization for production use.
