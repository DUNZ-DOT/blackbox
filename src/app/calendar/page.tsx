"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Event } from '@/types/event';
import { EnhancedCalendar } from '@/components/EnhancedCalendar';
import { EventForm } from '@/components/EventForm';
import { SearchFilter } from '@/components/SearchFilter';
import { GoogleLoginForm } from '@/components/GoogleLoginForm';
import { useGoogleAuth } from '@/components/GoogleAuthProvider';
import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { notificationService } from '@/lib/notification';
import { RealGoogleCalendarSync } from '@/lib/realGoogleCalendarSync';
import { seedPredefinedActivitiesAPI } from '@/lib/seedData';

export default function CalendarPage() {
  const { user, logout } = useGoogleAuth();
  const { theme, togglePrimaryColor } = useTheme();
  
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [isSeeding, setIsSeeding] = useState(false);

  const googleCalendarSync = new RealGoogleCalendarSync();

  const requestNotificationPermission = async () => {
    try {
      await notificationService.requestPermission();
    } catch (error) {
      console.warn('Failed to request notification permission:', error);
    }
  };

  const loadEvents = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/events');
      const data = await response.json();
      
      if (data.success) {
        setEvents(data.data);
        setFilteredEvents(data.data);
      } else {
        setError('Failed to load events');
      }
    } catch (error) {
      console.error('Error loading events:', error);
      setError('Failed to load events');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const seedActivities = useCallback(async () => {
    if (isSeeding) return;
    
    setIsSeeding(true);
    try {
      await seedPredefinedActivitiesAPI();
      await loadEvents(); // Reload events after seeding
    } catch (error) {
      console.error('Error seeding activities:', error);
    } finally {
      setIsSeeding(false);
    }
  }, [isSeeding, loadEvents]);

  // Load events on component mount
  useEffect(() => {
    if (user) {
      seedActivities();
      requestNotificationPermission();
    }
  }, [user, seedActivities]);

  const handleSaveEvent = async (eventData: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setIsLoading(true);
      setError('');

      const url = selectedEvent ? '/api/events' : '/api/events';
      const method = selectedEvent ? 'PUT' : 'POST';
      const body = selectedEvent ? { ...eventData, id: selectedEvent.id } : eventData;

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (data.success) {
        await loadEvents();
        setIsEventFormOpen(false);
        setSelectedEvent(null);

        // Schedule notifications for the event
        const eventDate = new Date(`${eventData.startDate}T${eventData.startTime}`);
        eventData.alertTimes.forEach(alertTime => {
          notificationService.scheduleEventReminder(
            eventData.description,
            eventDate,
            alertTime
          );
        });

        // Sync with Google Calendar
        try {
          if (selectedEvent) {
            await googleCalendarSync.updateEvent(selectedEvent.id, data.data);
          } else {
            await googleCalendarSync.createEvent(data.data);
          }
        } catch (syncError) {
          console.warn('Failed to sync with Google Calendar:', syncError);
        }
      } else {
        setError(data.error || 'Failed to save event');
      }
    } catch (error) {
      console.error('Error saving event:', error);
      setError('Failed to save event');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    try {
      setIsLoading(true);
      setError('');

      const response = await fetch(`/api/events?id=${eventId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        await loadEvents();
        setIsEventFormOpen(false);
        setSelectedEvent(null);

        // Sync deletion with Google Calendar
        try {
          await googleCalendarSync.deleteEvent(eventId);
        } catch (syncError) {
          console.warn('Failed to sync deletion with Google Calendar:', syncError);
        }
      } else {
        setError(data.error || 'Failed to delete event');
      }
    } catch (error) {
      console.error('Error deleting event:', error);
      setError('Failed to delete event');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncWithGoogle = async () => {
    try {
      setSyncStatus('syncing');
      
      const syncedEvents = await googleCalendarSync.syncEvents();
      
      // Merge with local events
      const mergedEvents = [...events];
      syncedEvents.forEach(googleEvent => {
        if (!mergedEvents.find(event => event.id === googleEvent.id)) {
          mergedEvents.push(googleEvent);
        }
      });
      
      setEvents(mergedEvents);
      setFilteredEvents(mergedEvents);
      setSyncStatus('success');
      
      setTimeout(() => setSyncStatus('idle'), 3000);
    } catch (error) {
      console.error('Sync error:', error);
      setSyncStatus('error');
      setError('Failed to sync with Google Calendar');
    }
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setIsEventFormOpen(true);
  };

  const handleNewEvent = () => {
    setSelectedEvent(null);
    setIsEventFormOpen(true);
  };

  const handleFilteredEvents = useCallback((filtered: Event[]) => {
    setFilteredEvents(filtered);
  }, []);

  if (!user) {
    return <GoogleLoginForm />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Digital Calendar</h1>
              <p className="text-muted-foreground">Welcome back, {user.name}</p>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={togglePrimaryColor}
                className="hidden sm:inline-flex"
              >
                Theme: {theme.primary}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleSyncWithGoogle}
                disabled={syncStatus === 'syncing'}
                className="hidden sm:inline-flex"
              >
                {syncStatus === 'syncing' ? 'Syncing...' : 'Sync Google'}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Sync Status */}
        {syncStatus !== 'idle' && (
          <div className="mb-6">
            {syncStatus === 'success' && (
              <Alert>
                <AlertDescription>Successfully synced with Google Calendar!</AlertDescription>
              </Alert>
            )}
            {syncStatus === 'error' && (
              <Alert variant="destructive">
                <AlertDescription>Failed to sync with Google Calendar</AlertDescription>
              </Alert>
            )}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isSeeding ? '...' : events.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isSeeding ? '...' : events.filter(event => {
                  const eventDate = new Date(event.startDate);
                  const now = new Date();
                  return eventDate.getMonth() === now.getMonth() && 
                         eventDate.getFullYear() === now.getFullYear();
                }).length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isSeeding ? '...' : events.filter(event => new Date(event.startDate) > new Date()).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex flex-col gap-2">
              <Button
                onClick={handleNewEvent}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-black"
                disabled={isSeeding}
              >
                {isSeeding ? 'Loading Activities...' : '+ New Event'}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleSyncWithGoogle}
                disabled={syncStatus === 'syncing'}
                className="w-full sm:hidden"
              >
                {syncStatus === 'syncing' ? 'Syncing...' : 'Sync Google'}
              </Button>
            </div>

            <SearchFilter
              events={events}
              onFilteredEvents={handleFilteredEvents}
            />

            {/* Google Calendar Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Google Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge variant={user ? 'default' : 'secondary'}>
                    {user ? 'Connected' : 'Disconnected'}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Authenticated with: {user?.email}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Calendar */}
          <div className="lg:col-span-3">
            {isSeeding ? (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading Electoral Commission Activities...</p>
                </div>
              </div>
            ) : (
              <EnhancedCalendar
                events={filteredEvents}
                onDateSelect={setSelectedDate}
                onEventClick={handleEventClick}
                selectedDate={selectedDate}
              />
            )}
          </div>
        </div>
      </div>

      {/* Event Form Dialog */}
      <Dialog open={isEventFormOpen} onOpenChange={setIsEventFormOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedEvent ? 'Edit Event' : 'Create New Event'}
            </DialogTitle>
          </DialogHeader>
          <EventForm
            event={selectedEvent || undefined}
            onSave={handleSaveEvent}
            onCancel={() => {
              setIsEventFormOpen(false);
              setSelectedEvent(null);
            }}
            onDelete={selectedEvent ? handleDeleteEvent : undefined}
            isLoading={isLoading}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
