"use client";

import React, { useState, useMemo } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Event, CalendarView } from '@/types/event';
import { cn } from '@/lib/utils';

interface EnhancedCalendarProps {
  events: Event[];
  onDateSelect: (date: Date) => void;
  onEventClick: (event: Event) => void;
  selectedDate?: Date;
  className?: string;
}

export function EnhancedCalendar({
  events,
  onDateSelect,
  onEventClick,
  selectedDate,
  className
}: EnhancedCalendarProps) {
  const [view, setView] = useState<CalendarView['type']>('monthly');
  const [currentDate, setCurrentDate] = useState(selectedDate || new Date());

  // Get events for a specific date
  const getEventsForDate = (date: Date): Event[] => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(event => 
      event.startDate <= dateStr && event.endDate >= dateStr
    );
  };

  // Get events for current view
  const getEventsForView = useMemo(() => {
    const today = new Date();
    const currentDateStr = currentDate.toISOString().split('T')[0];

    switch (view) {
      case 'daily':
        return events.filter(event => 
          event.startDate <= currentDateStr && event.endDate >= currentDateStr
        );
      case 'weekly':
        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        
        const startStr = startOfWeek.toISOString().split('T')[0];
        const endStr = endOfWeek.toISOString().split('T')[0];
        
        return events.filter(event => 
          (event.startDate >= startStr && event.startDate <= endStr) ||
          (event.endDate >= startStr && event.endDate <= endStr) ||
          (event.startDate <= startStr && event.endDate >= endStr)
        );
      case 'monthly':
      default:
        const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        
        const monthStartStr = startOfMonth.toISOString().split('T')[0];
        const monthEndStr = endOfMonth.toISOString().split('T')[0];
        
        return events.filter(event => 
          (event.startDate >= monthStartStr && event.startDate <= monthEndStr) ||
          (event.endDate >= monthStartStr && event.endDate <= monthEndStr) ||
          (event.startDate <= monthStartStr && event.endDate >= monthEndStr)
        );
    }
  }, [events, view, currentDate]);

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setCurrentDate(date);
      onDateSelect(date);
    }
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    
    switch (view) {
      case 'daily':
        newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
        break;
      case 'weekly':
        newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
        break;
      case 'monthly':
        newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
        break;
    }
    
    setCurrentDate(newDate);
  };

  const formatDateRange = () => {
    switch (view) {
      case 'daily':
        return currentDate.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      case 'weekly':
        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        
        return `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
      case 'monthly':
        return currentDate.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long'
        });
    }
  };

  const renderDailyView = () => (
    <div className="space-y-4">
      <div className="grid gap-4">
        {getEventsForView.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No events scheduled for this day
          </div>
        ) : (
          getEventsForView.map(event => (
            <Card
              key={event.id}
              className="cursor-pointer hover:shadow-md transition-shadow border-l-4 border-l-yellow-500"
              onClick={() => onEventClick(event)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{event.description}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {event.startTime} - {event.endTime}
                    </p>
                    {event.description && (
                      <p className="text-sm mb-2">{event.description}</p>
                    )}
                  </div>
                  <Badge
                    variant={event.priority === 'Independent Electoral Commission' ? 'default' : 'secondary'}
                    className="ml-2"
                  >
                    {event.priority === 'Independent Electoral Commission' ? 'IEC' : 'IPA'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );

  const renderWeeklyView = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    const weekDays = Array.from({ length: 7 }, (_, i) => {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      return day;
    });

    return (
      <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
        {weekDays.map(day => {
          const dayEvents = getEventsForDate(day);
          const isToday = day.toDateString() === new Date().toDateString();
          
          return (
            <Card
              key={day.toISOString()}
              className={cn(
                "min-h-[120px] cursor-pointer hover:shadow-md transition-shadow",
                isToday && "ring-2 ring-yellow-500"
              )}
              onClick={() => handleDateChange(day)}
            >
              <CardHeader className="p-2">
                <CardTitle className="text-sm text-center">
                  {day.toLocaleDateString('en-US', { weekday: 'short' })}
                  <br />
                  {day.getDate()}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2 space-y-1">
                {dayEvents.slice(0, 3).map(event => (
                  <div
                    key={event.id}
                    className="text-xs p-1 bg-yellow-100 text-yellow-800 rounded truncate cursor-pointer hover:bg-yellow-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick(event);
                    }}
                  >
                    {event.description}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-muted-foreground text-center">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  const renderMonthlyView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Get first day of month and calculate starting position
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDayOfMonth.getDay(); // 0 = Sunday
    const daysInMonth = lastDayOfMonth.getDate();
    
    // Create calendar grid
    const calendarDays = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonthDate = new Date(year, month, -startingDayOfWeek + i + 1);
      calendarDays.push({
        date: prevMonthDate,
        isCurrentMonth: false,
        isPrevMonth: true
      });
    }
    
    // Add days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      calendarDays.push({
        date,
        isCurrentMonth: true,
        isPrevMonth: false
      });
    }
    
    // Add days from next month to complete the grid (6 rows × 7 days = 42 cells)
    const remainingCells = 42 - calendarDays.length;
    for (let day = 1; day <= remainingCells; day++) {
      const nextMonthDate = new Date(year, month + 1, day);
      calendarDays.push({
        date: nextMonthDate,
        isCurrentMonth: false,
        isPrevMonth: false
      });
    }

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    
    return (
      <div className="space-y-4">
        {/* Custom Monthly Calendar Grid */}
        <div className="border rounded-lg overflow-hidden bg-white">
          {/* Day Headers */}
          <div className="grid grid-cols-7 bg-gray-50 border-b">
            {dayNames.map(dayName => (
              <div
                key={dayName}
                className="p-3 text-center text-sm font-semibold text-gray-700 border-r last:border-r-0"
              >
                {dayName}
              </div>
            ))}
          </div>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7">
            {calendarDays.map((calendarDay, index) => {
              const dayEvents = getEventsForDate(calendarDay.date);
              const isToday = calendarDay.date.toDateString() === today.toDateString();
              const isSelected = selectedDate && calendarDay.date.toDateString() === selectedDate.toDateString();
              
              return (
                <div
                  key={index}
                  className={cn(
                    "min-h-[100px] p-2 border-r border-b last:border-r-0 cursor-pointer hover:bg-gray-50 transition-colors relative",
                    !calendarDay.isCurrentMonth && "bg-gray-50 text-gray-400",
                    isToday && "bg-blue-50 ring-2 ring-blue-500 ring-inset",
                    isSelected && "bg-yellow-50 ring-2 ring-yellow-500 ring-inset"
                  )}
                  onClick={() => handleDateChange(calendarDay.date)}
                >
                  {/* Date Number */}
                  <div className={cn(
                    "text-sm font-medium mb-1",
                    isToday && "text-blue-700 font-bold",
                    isSelected && "text-yellow-700 font-bold",
                    !calendarDay.isCurrentMonth && "text-gray-400"
                  )}>
                    {calendarDay.date.getDate()}
                  </div>
                  
                  {/* Events */}
                  <div className="space-y-1">
                    {dayEvents.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={cn(
                          "text-xs p-1 rounded truncate cursor-pointer transition-colors",
                          event.priority === 'Independent Electoral Commission' 
                            ? "bg-yellow-200 text-yellow-800 hover:bg-yellow-300" 
                            : "bg-blue-200 text-blue-800 hover:bg-blue-300"
                        )}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick(event);
                        }}
                        title={`${event.description} (${event.startTime} - ${event.endTime})`}
                      >
                        {event.description}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-gray-500 text-center font-medium">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                  
                  {/* Event indicator dot for days with events */}
                  {dayEvents.length > 0 && (
                    <div className="absolute top-1 right-1 w-2 h-2 bg-yellow-500 rounded-full"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Selected Date Events */}
        {selectedDate && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Events for {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {getEventsForDate(selectedDate).length === 0 ? (
                <p className="text-muted-foreground">No events scheduled for this day</p>
              ) : (
                <div className="space-y-2">
                  {getEventsForDate(selectedDate).map(event => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg cursor-pointer hover:bg-yellow-100 transition-colors"
                      onClick={() => onEventClick(event)}
                    >
                      <div>
                        <h4 className="font-medium">{event.description}</h4>
                        <p className="text-sm text-muted-foreground">
                          {event.startTime} - {event.endTime}
                        </p>
                        {event.description && (
                          <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                        )}
                      </div>
                      <Badge
                        variant={event.priority === 'Independent Electoral Commission' ? 'default' : 'secondary'}
                      >
                        {event.priority === 'Independent Electoral Commission' ? 'IEC' : 'IPA'}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDate('prev')}
            >
              ←
            </Button>
            <h2 className="text-xl font-semibold">{formatDateRange()}</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDate('next')}
            >
              →
            </Button>
          </div>
          
          <div className="flex gap-2">
            {(['daily', 'weekly', 'monthly'] as const).map(viewType => (
              <Button
                key={viewType}
                variant={view === viewType ? 'default' : 'outline'}
                size="sm"
                onClick={() => setView(viewType)}
                className={view === viewType ? 'bg-yellow-500 hover:bg-yellow-600 text-black' : ''}
              >
                {viewType.charAt(0).toUpperCase() + viewType.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {view === 'daily' && renderDailyView()}
        {view === 'weekly' && renderWeeklyView()}
        {view === 'monthly' && renderMonthlyView()}
      </CardContent>
    </Card>
  );
}
