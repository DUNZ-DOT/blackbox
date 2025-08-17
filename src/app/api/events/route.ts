import { NextRequest, NextResponse } from 'next/server';
import { Event } from '@/types/event';

// In-memory storage for demo purposes
// In production, this would be replaced with a database
let events: Event[] = [];

// Load events from localStorage simulation (server-side)
function loadEvents(): Event[] {
  // In a real app, this would load from a database
  return events;
}

function saveEvents(newEvents: Event[]): void {
  events = newEvents;
  // In a real app, this would save to a database
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const priority = searchParams.get('priority');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let filteredEvents = loadEvents();

    // Apply filters
    if (search) {
      const searchLower = search.toLowerCase();
      filteredEvents = filteredEvents.filter(event =>
        event.description.toLowerCase().includes(searchLower)
      );
    }

    if (priority) {
      filteredEvents = filteredEvents.filter(event => event.priority === priority);
    }

    if (startDate) {
      filteredEvents = filteredEvents.filter(event => event.startDate >= startDate);
    }

    if (endDate) {
      filteredEvents = filteredEvents.filter(event => event.endDate <= endDate);
    }

    return NextResponse.json({
      success: true,
      data: filteredEvents,
      count: filteredEvents.length
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['description', 'startDate', 'endDate', 'startTime', 'endTime', 'priority'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate priority
    if (!['Independent Electoral Commission', 'Internal Party Activity'].includes(body.priority)) {
      return NextResponse.json(
        { success: false, error: 'Invalid priority value' },
        { status: 400 }
      );
    }

    const currentEvents = loadEvents();
    
    // Check if an event with the same ID already exists (for predefined activities)
    const existingEventIndex = body.id ? currentEvents.findIndex(event => event.id === body.id) : -1;
    
    if (existingEventIndex !== -1) {
      // Event already exists, return it instead of creating a duplicate
      return NextResponse.json({
        success: true,
        data: currentEvents[existingEventIndex],
        message: 'Activity already exists'
      }, { status: 200 });
    }

    // Create new event
    const newEvent: Event = {
      id: body.id || Math.random().toString(36).substr(2, 9),
      description: body.description,
      startDate: body.startDate,
      endDate: body.endDate,
      startTime: body.startTime,
      endTime: body.endTime,
      priority: body.priority,
      alertTimes: body.alertTimes || [],
      createdAt: body.createdAt || new Date().toISOString(),
      updatedAt: body.updatedAt || new Date().toISOString()
    };

    currentEvents.push(newEvent);
    saveEvents(currentEvents);

    return NextResponse.json({
      success: true,
      data: newEvent,
      message: 'Activity created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating activity:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create activity' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.id) {
      return NextResponse.json(
        { success: false, error: 'Activity ID is required' },
        { status: 400 }
      );
    }

    const currentEvents = loadEvents();
    const eventIndex = currentEvents.findIndex(event => event.id === body.id);
    
    if (eventIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Activity not found' },
        { status: 404 }
      );
    }

    // Update event
    const updatedEvent: Event = {
      ...currentEvents[eventIndex],
      ...body,
      updatedAt: new Date().toISOString()
    };

    currentEvents[eventIndex] = updatedEvent;
    saveEvents(currentEvents);

    return NextResponse.json({
      success: true,
      data: updatedEvent,
      message: 'Activity updated successfully'
    });
  } catch (error) {
    console.error('Error updating activity:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update activity' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Activity ID is required' },
        { status: 400 }
      );
    }

    const currentEvents = loadEvents();
    const eventIndex = currentEvents.findIndex(event => event.id === id);
    
    if (eventIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Activity not found' },
        { status: 404 }
      );
    }

    const deletedEvent = currentEvents.splice(eventIndex, 1)[0];
    saveEvents(currentEvents);

    return NextResponse.json({
      success: true,
      data: deletedEvent,
      message: 'Activity deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting activity:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete activity' },
      { status: 500 }
    );
  }
}
