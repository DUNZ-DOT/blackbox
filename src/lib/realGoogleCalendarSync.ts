"use client";

import { Event } from '@/types/event';

export class RealGoogleCalendarSync {
  async syncEvents(): Promise<Event[]> {
    try {
      const response = await fetch('/api/google-calendar');
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error);
      }

      // Convert Google Calendar events to our Event format
      return result.data.map((gEvent: unknown) => {
        const event = gEvent as {
          id: string;
          summary?: string;
          description?: string;
          start?: { dateTime?: string; date?: string };
          end?: { dateTime?: string; date?: string };
          created?: string;
          updated?: string;
        };
        
        return {
          id: event.id,
          description: event.summary || event.description || 'No description',
          startDate: event.start?.dateTime?.split('T')[0] || event.start?.date || new Date().toISOString().split('T')[0],
          endDate: event.end?.dateTime?.split('T')[0] || event.end?.date || new Date().toISOString().split('T')[0],
          startTime: event.start?.dateTime?.split('T')[1]?.substring(0, 5) || '09:00',
          endTime: event.end?.dateTime?.split('T')[1]?.substring(0, 5) || '10:00',
          priority: 'Independent Electoral Commission' as const,
          alertTimes: [],
          createdAt: event.created || new Date().toISOString(),
          updatedAt: event.updated || new Date().toISOString(),
        };
      });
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

  async updateEvent(eventId: string, event: Event): Promise<void> {
    try {
      const response = await fetch('/api/google-calendar', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ eventId, event }),
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('Failed to update event in Google Calendar:', error);
      throw error;
    }
  }

  async deleteEvent(eventId: string): Promise<void> {
    try {
      const response = await fetch('/api/google-calendar', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ eventId }),
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('Failed to delete event from Google Calendar:', error);
      throw error;
    }
  }
}
