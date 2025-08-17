import { Event } from '@/types/event';

export class GoogleCalendarSync {
  private static instance: GoogleCalendarSync;
  private syncEnabled: boolean = false;

  private constructor() {}

  static getInstance(): GoogleCalendarSync {
    if (!GoogleCalendarSync.instance) {
      GoogleCalendarSync.instance = new GoogleCalendarSync();
    }
    return GoogleCalendarSync.instance;
  }

  async enableSync(): Promise<boolean> {
    try {
      // Simulate API authentication
      await new Promise(resolve => setTimeout(resolve, 1000));
      this.syncEnabled = true;
      localStorage.setItem('google-calendar-sync', 'enabled');
      return true;
    } catch (error) {
      console.error('Failed to enable Google Calendar sync:', error);
      return false;
    }
  }

  disableSync(): void {
    this.syncEnabled = false;
    localStorage.removeItem('google-calendar-sync');
  }

  isSyncEnabled(): boolean {
    if (this.syncEnabled) return true;
    return localStorage.getItem('google-calendar-sync') === 'enabled';
  }

  async syncEvents(localEvents: Event[]): Promise<Event[]> {
    if (!this.isSyncEnabled()) {
      throw new Error('Google Calendar sync is not enabled');
    }

    try {
      // Simulate API call to Google Calendar
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock Google Calendar events
      const mockGoogleEvents: Event[] = [
        {
          id: 'google-1',
          title: 'Team Meeting (From Google Calendar)',
          description: 'Weekly team sync meeting',
          startDate: new Date().toISOString().split('T')[0],
          endDate: new Date().toISOString().split('T')[0],
          startTime: '10:00',
          endTime: '11:00',
          priority: 'Internal Party Activity',
          alertTimes: ['1day'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'google-2',
          title: 'Electoral Commission Review (From Google Calendar)',
          description: 'Review of electoral processes',
          startDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
          endDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
          startTime: '14:00',
          endTime: '16:00',
          priority: 'Independent Electoral Commission',
          alertTimes: ['1week', '1day'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];

      // Merge local and Google events (remove duplicates by ID)
      const mergedEvents = [...localEvents];
      mockGoogleEvents.forEach(googleEvent => {
        if (!mergedEvents.find(event => event.id === googleEvent.id)) {
          mergedEvents.push(googleEvent);
        }
      });

      return mergedEvents;
    } catch (error) {
      console.error('Failed to sync with Google Calendar:', error);
      throw error;
    }
  }

  async pushEventToGoogle(event: Event): Promise<boolean> {
    if (!this.isSyncEnabled()) {
      return false;
    }

    try {
      // Simulate pushing event to Google Calendar
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Event pushed to Google Calendar:', event.title);
      return true;
    } catch (error) {
      console.error('Failed to push event to Google Calendar:', error);
      return false;
    }
  }

  async updateEventInGoogle(event: Event): Promise<boolean> {
    if (!this.isSyncEnabled()) {
      return false;
    }

    try {
      // Simulate updating event in Google Calendar
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Event updated in Google Calendar:', event.title);
      return true;
    } catch (error) {
      console.error('Failed to update event in Google Calendar:', error);
      return false;
    }
  }

  async deleteEventFromGoogle(eventId: string): Promise<boolean> {
    if (!this.isSyncEnabled()) {
      return false;
    }

    try {
      // Simulate deleting event from Google Calendar
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Event deleted from Google Calendar:', eventId);
      return true;
    } catch (error) {
      console.error('Failed to delete event from Google Calendar:', error);
      return false;
    }
  }

  getLastSyncTime(): Date | null {
    const lastSync = localStorage.getItem('last-google-sync');
    return lastSync ? new Date(lastSync) : null;
  }

  private updateLastSyncTime(): void {
    localStorage.setItem('last-google-sync', new Date().toISOString());
  }
}

export const googleCalendarSync = GoogleCalendarSync.getInstance();
