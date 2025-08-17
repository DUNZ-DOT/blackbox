# Google Sign-In and Google Calendar Integration Guide

This guide will help you replace the mock authentication and calendar sync with real Google services.

## Prerequisites

### 1. Google Cloud Console Setup

1. **Create a Google Cloud Project:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Note your Project ID

2. **Enable Required APIs:**
   ```bash
   # Enable Google Calendar API
   gcloud services enable calendar-json.googleapis.com
   
   # Enable Google+ API (for user info)
   gcloud services enable plus.googleapis.com
   ```

3. **Create OAuth 2.0 Credentials:**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add authorized origins: `http://localhost:8000`, `https://yourdomain.com`
   - Add authorized redirect URIs: `http://localhost:8000/api/auth/callback/google`
   - Save the Client ID and Client Secret

## Installation

### 1. Install Required Dependencies

```bash
npm install next-auth @next-auth/prisma-adapter googleapis
npm install @types/google.accounts @types/gapi @types/gapi.client.calendar
```

### 2. Environment Variables

Create or update `.env.local`:

```env
# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# NextAuth
NEXTAUTH_URL=http://localhost:8000
NEXTAUTH_SECRET=your_random_secret_here

# Optional: Database URL if using persistent storage
DATABASE_URL=your_database_url_here
```

## Implementation Steps

### Step 1: Replace Mock Authentication with NextAuth

#### 1.1 Create NextAuth Configuration

Create `src/app/api/auth/[...nextauth]/route.ts`:

```typescript
import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: 'openid email profile https://www.googleapis.com/auth/calendar'
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token
        token.refreshToken = account.refresh_token
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string
      session.refreshToken = token.refreshToken as string
      return session
    }
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error'
  }
})

export { handler as GET, handler as POST }
```

#### 1.2 Update AuthProvider

Replace `src/components/AuthProvider.tsx`:

```typescript
"use client";

import React, { createContext, useContext } from 'react';
import { SessionProvider, useSession, signIn, signOut } from 'next-auth/react';

interface AuthContextType {
  user: any;
  login: () => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProviderInner({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  const login = () => {
    signIn('google', { callbackUrl: '/calendar' });
  };

  const logout = () => {
    signOut({ callbackUrl: '/' });
  };

  return (
    <AuthContext.Provider value={{
      user: session?.user || null,
      login,
      logout,
      isLoading: status === 'loading'
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthProviderInner>{children}</AuthProviderInner>
    </SessionProvider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
```

#### 1.3 Update LoginForm Component

Replace `src/components/LoginForm.tsx`:

```typescript
"use client";

import { useState } from 'react';
import { useAuth } from './AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function LoginForm() {
  const { login, isLoading } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    try {
      await login();
    } catch (error) {
      console.error('Sign in failed:', error);
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Digital Calendar</CardTitle>
          <CardDescription>
            Sign in with your Google account to access your calendar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleGoogleSignIn}
            disabled={isLoading || isSigningIn}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

### Step 2: Implement Real Google Calendar Integration

#### 2.1 Create Google Calendar Service

Create `src/lib/googleCalendar.ts`:

```typescript
import { google } from 'googleapis';
import { Event } from '@/types/event';

export class GoogleCalendarService {
  private calendar;

  constructor(accessToken: string) {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });
    this.calendar = google.calendar({ version: 'v3', auth });
  }

  async getEvents(timeMin?: string, timeMax?: string) {
    try {
      const response = await this.calendar.events.list({
        calendarId: 'primary',
        timeMin: timeMin || new Date().toISOString(),
        timeMax: timeMax,
        maxResults: 2500,
        singleEvents: true,
        orderBy: 'startTime',
      });

      return response.data.items || [];
    } catch (error) {
      console.error('Error fetching Google Calendar events:', error);
      throw error;
    }
  }

  async createEvent(event: Event) {
    try {
      const googleEvent = {
        summary: event.description,
        description: event.description,
        start: {
          dateTime: `${event.startDate}T${event.startTime}:00`,
          timeZone: 'UTC',
        },
        end: {
          dateTime: `${event.endDate}T${event.endTime}:00`,
          timeZone: 'UTC',
        },
        reminders: {
          useDefault: false,
          overrides: event.alertTimes.map(alertTime => ({
            method: 'popup',
            minutes: this.getMinutesFromAlertTime(alertTime),
          })),
        },
      };

      const response = await this.calendar.events.insert({
        calendarId: 'primary',
        requestBody: googleEvent,
      });

      return response.data;
    } catch (error) {
      console.error('Error creating Google Calendar event:', error);
      throw error;
    }
  }

  async updateEvent(eventId: string, event: Event) {
    try {
      const googleEvent = {
        summary: event.description,
        description: event.description,
        start: {
          dateTime: `${event.startDate}T${event.startTime}:00`,
          timeZone: 'UTC',
        },
        end: {
          dateTime: `${event.endDate}T${event.endTime}:00`,
          timeZone: 'UTC',
        },
        reminders: {
          useDefault: false,
          overrides: event.alertTimes.map(alertTime => ({
            method: 'popup',
            minutes: this.getMinutesFromAlertTime(alertTime),
          })),
        },
      };

      const response = await this.calendar.events.update({
        calendarId: 'primary',
        eventId: eventId,
        requestBody: googleEvent,
      });

      return response.data;
    } catch (error) {
      console.error('Error updating Google Calendar event:', error);
      throw error;
    }
  }

  async deleteEvent(eventId: string) {
    try {
      await this.calendar.events.delete({
        calendarId: 'primary',
        eventId: eventId,
      });
    } catch (error) {
      console.error('Error deleting Google Calendar event:', error);
      throw error;
    }
  }

  private getMinutesFromAlertTime(alertTime: string): number {
    const alertMap: { [key: string]: number } = {
      '1month': 43200, // 30 days * 24 hours * 60 minutes
      '3weeks': 30240, // 21 days * 24 hours * 60 minutes
      '2weeks': 20160, // 14 days * 24 hours * 60 minutes
      '1week': 10080,  // 7 days * 24 hours * 60 minutes
      '3days': 4320,   // 3 days * 24 hours * 60 minutes
      '2days': 2880,   // 2 days * 24 hours * 60 minutes
      '1day': 1440,    // 1 day * 24 hours * 60 minutes
    };
    return alertMap[alertTime] || 1440;
  }
}
```

#### 2.2 Create API Route for Google Calendar Sync

Create `src/app/api/google-calendar/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { GoogleCalendarService } from '@/lib/googleCalendar';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.accessToken) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const googleCalendar = new GoogleCalendarService(session.accessToken as string);
    const events = await googleCalendar.getEvents();

    return NextResponse.json({ success: true, data: events });
  } catch (error) {
    console.error('Google Calendar sync error:', error);
    return NextResponse.json(
      { error: 'Failed to sync with Google Calendar' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.accessToken) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const event = await request.json();
    const googleCalendar = new GoogleCalendarService(session.accessToken as string);
    const createdEvent = await googleCalendar.createEvent(event);

    return NextResponse.json({ success: true, data: createdEvent });
  } catch (error) {
    console.error('Google Calendar create error:', error);
    return NextResponse.json(
      { error: 'Failed to create event in Google Calendar' },
      { status: 500 }
    );
  }
}
```

#### 2.3 Update Google Calendar Sync Component

Replace `src/lib/googleCalendarSync.ts`:

```typescript
"use client";

import { Event } from '@/types/event';

export class GoogleCalendarSync {
  async syncEvents(): Promise<Event[]> {
    try {
      const response = await fetch('/api/google-calendar');
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error);
      }

      // Convert Google Calendar events to our Event format
      return result.data.map((gEvent: any) => ({
        id: gEvent.id,
        description: gEvent.summary || gEvent.description || 'No description',
        startDate: gEvent.start?.dateTime?.split('T')[0] || gEvent.start?.date,
        endDate: gEvent.end?.dateTime?.split('T')[0] || gEvent.end?.date,
        startTime: gEvent.start?.dateTime?.split('T')[1]?.substring(0, 5) || '09:00',
        endTime: gEvent.end?.dateTime?.split('T')[1]?.substring(0, 5) || '10:00',
        priority: 'Independent Electoral Commission' as const,
        alertTimes: [],
        createdAt: gEvent.created || new Date().toISOString(),
        updatedAt: gEvent.updated || new Date().toISOString(),
      }));
    } catch (error) {
      console.error('Failed to sync with Google Calendar:', error);
      throw error;
    }
  }

  async createEvent(event: Event): Promise<void> {
    try {
      const response = await fetch('/api/google-calendar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('Failed to create event in Google Calendar:', error);
      throw error;
    }
  }
}
```

### Step 3: Update Main Layout

Update `src/app/layout.tsx`:

```typescript
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Digital Calendar",
  description: "A comprehensive digital calendar application with Google integration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
```

### Step 4: Update Calendar Page

Update `src/app/calendar/page.tsx` to include Google Calendar sync:

```typescript
// Add this to the existing calendar page
const handleSyncWithGoogle = async () => {
  try {
    setIsLoading(true);
    const googleSync = new GoogleCalendarSync();
    const googleEvents = await googleSync.syncEvents();
    
    // Merge with existing events
    setEvents(prevEvents => {
      const merged = [...prevEvents];
      googleEvents.forEach(gEvent => {
        if (!merged.find(e => e.id === gEvent.id)) {
          merged.push(gEvent);
        }
      });
      return merged;
    });
    
    // Show success notification
    // You can use your notification system here
  } catch (error) {
    console.error('Sync failed:', error);
    // Show error notification
  } finally {
    setIsLoading(false);
  }
};
```

## Testing

### 1. Test Authentication

1. Start your development server: `npm run dev`
2. Navigate to `http://localhost:8000`
3. Click "Sign in with Google"
4. Complete the OAuth flow
5. Verify you're redirected to the calendar page

### 2. Test Calendar Integration

1. Create an event in your application
2. Check if it appears in your Google Calendar
3. Create an event in Google Calendar
4. Click "Sync Google" in your application
5. Verify the event appears in your application

## Security Considerations

1. **Token Management:**
   - Implement token refresh logic
   - Store tokens securely
   - Handle token expiration

2. **Scopes:**
   - Only request necessary permissions
   - Consider read-only vs read-write access

3. **Rate Limiting:**
   - Implement proper rate limiting for API calls
   - Handle quota exceeded errors

4. **Data Validation:**
   - Validate all data from Google Calendar API
   - Sanitize user inputs

## Troubleshooting

### Common Issues:

1. **"Invalid client" error:**
   - Check your OAuth credentials
   - Verify authorized origins and redirect URIs

2. **"Insufficient permissions" error:**
   - Check OAuth scopes
   - Re-authenticate with proper permissions

3. **"Quota exceeded" error:**
   - Implement exponential backoff
   - Consider caching strategies

4. **Token refresh issues:**
   - Implement proper token refresh logic
   - Handle refresh token expiration

## Production Deployment

1. **Environment Variables:**
   - Set all required environment variables
   - Use secure secret management

2. **Domain Configuration:**
   - Update authorized origins in Google Console
   - Update redirect URIs for production domain

3. **SSL Certificate:**
   - Ensure HTTPS is enabled
   - Google OAuth requires secure connections

This guide provides a complete implementation path from mock authentication to real Google integration. Follow the steps sequentially and test each component before moving to the next.
