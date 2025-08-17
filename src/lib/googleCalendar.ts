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
            method: 'popup' as const,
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
            method: 'popup' as const,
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
