export interface Event {
  id: string;
  description: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  priority: 'Independent Electoral Commission' | 'Internal Party Activity';
  alertTimes: AlertTime[];
  createdAt: string;
  updatedAt: string;
}

export type AlertTime = '1month' | '3weeks' | '2weeks' | '1week' | '3days' | '2days' | '1day';

export interface CalendarView {
  type: 'daily' | 'weekly' | 'monthly';
  currentDate: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAuthenticated: boolean;
}

export interface Theme {
  primary: 'yellow' | 'blue';
  mode: 'light' | 'dark';
}
