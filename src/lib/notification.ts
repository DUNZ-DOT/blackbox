import { AlertTime } from '@/types/event';

export class NotificationService {
  private static instance: NotificationService;
  private permission: NotificationPermission = 'default';

  private constructor() {
    this.checkPermission();
  }

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  private checkPermission(): void {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      this.permission = Notification.permission;
    }
  }

  async requestPermission(): Promise<boolean> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      console.warn('This browser does not support notifications');
      return false;
    }

    if (this.permission === 'granted') {
      return true;
    }

    const permission = await Notification.requestPermission();
    this.permission = permission;
    return permission === 'granted';
  }

  showNotification(title: string, options?: NotificationOptions): void {
    if (typeof window === 'undefined') {
      console.warn('Notifications not available on server side');
      return;
    }

    if (this.permission !== 'granted') {
      console.warn('Notification permission not granted');
      return;
    }

    const notification = new Notification(title, {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      ...options
    });

    // Auto close after 5 seconds
    setTimeout(() => {
      notification.close();
    }, 5000);
  }

  scheduleEventReminder(
    eventTitle: string,
    eventDate: Date,
    alertTime: AlertTime
  ): void {
    const alertMilliseconds = this.getAlertTimeInMilliseconds(alertTime);
    const alertDate = new Date(eventDate.getTime() - alertMilliseconds);
    const now = new Date();

    if (alertDate <= now) {
      // If alert time has passed, show notification immediately
      this.showNotification(`Reminder: ${eventTitle}`, {
        body: `Event is coming up soon!`,
        tag: `event-${eventTitle}-${alertTime}`
      });
      return;
    }

    const timeUntilAlert = alertDate.getTime() - now.getTime();

    setTimeout(() => {
      this.showNotification(`Reminder: ${eventTitle}`, {
        body: `Event starts ${this.getAlertTimeLabel(alertTime)}`,
        tag: `event-${eventTitle}-${alertTime}`
      });
    }, timeUntilAlert);
  }

  private getAlertTimeInMilliseconds(alertTime: AlertTime): number {
    const timeMap: Record<AlertTime, number> = {
      '1month': 30 * 24 * 60 * 60 * 1000,
      '3weeks': 21 * 24 * 60 * 60 * 1000,
      '2weeks': 14 * 24 * 60 * 60 * 1000,
      '1week': 7 * 24 * 60 * 60 * 1000,
      '3days': 3 * 24 * 60 * 60 * 1000,
      '2days': 2 * 24 * 60 * 60 * 1000,
      '1day': 1 * 24 * 60 * 60 * 1000
    };
    return timeMap[alertTime];
  }

  private getAlertTimeLabel(alertTime: AlertTime): string {
    const labelMap: Record<AlertTime, string> = {
      '1month': 'in 1 month',
      '3weeks': 'in 3 weeks',
      '2weeks': 'in 2 weeks',
      '1week': 'in 1 week',
      '3days': 'in 3 days',
      '2days': 'in 2 days',
      '1day': 'tomorrow'
    };
    return labelMap[alertTime];
  }

  getAlertTimeOptions(): { value: AlertTime; label: string }[] {
    return [
      { value: '1month', label: '1 Month Before' },
      { value: '3weeks', label: '3 Weeks Before' },
      { value: '2weeks', label: '2 Weeks Before' },
      { value: '1week', label: '1 Week Before' },
      { value: '3days', label: '3 Days Before' },
      { value: '2days', label: '2 Days Before' },
      { value: '1day', label: '1 Day Before' }
    ];
  }
}

export const notificationService = NotificationService.getInstance();
