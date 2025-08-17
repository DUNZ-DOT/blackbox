import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { GoogleCalendarService } from '@/lib/googleCalendar';

export async function GET(_request: NextRequest) {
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
