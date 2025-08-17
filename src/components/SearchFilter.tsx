"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Event } from '@/types/event';

interface SearchFilterProps {
  events: Event[];
  onFilteredEvents: (filteredEvents: Event[]) => void;
  className?: string;
}

interface FilterState {
  search: string;
  priority: string;
  startDate: string;
  endDate: string;
  dateRange: string;
}

export function SearchFilter({ events, onFilteredEvents, className }: SearchFilterProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    priority: '',
    startDate: '',
    endDate: '',
    dateRange: ''
  });

  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 300);

    return () => clearTimeout(timer);
  }, [filters.search]);

  // Apply filters whenever filters or events change
  const filteredEvents = useMemo(() => {
    let filtered = [...events];

    // Search filter
    if (debouncedSearch.trim()) {
      const searchLower = debouncedSearch.toLowerCase();
      filtered = filtered.filter(event =>
        event.description.toLowerCase().includes(searchLower)
      );
    }

    // Priority filter
    if (filters.priority && filters.priority !== 'all') {
      filtered = filtered.filter(event => event.priority === filters.priority);
    }

    // Date range filter
    if (filters.dateRange && filters.dateRange !== 'all') {
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      
      switch (filters.dateRange) {
        case 'today':
          filtered = filtered.filter(event => event.startDate === todayStr);
          break;
        case 'week':
          const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
          const weekStr = weekFromNow.toISOString().split('T')[0];
          filtered = filtered.filter(event => 
            event.startDate >= todayStr && event.startDate <= weekStr
          );
          break;
        case 'month':
          const monthFromNow = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
          const monthStr = monthFromNow.toISOString().split('T')[0];
          filtered = filtered.filter(event => 
            event.startDate >= todayStr && event.startDate <= monthStr
          );
          break;
        case 'past':
          filtered = filtered.filter(event => event.startDate < todayStr);
          break;
      }
    }

    // Custom date range filter
    if (filters.startDate) {
      filtered = filtered.filter(event => event.startDate >= filters.startDate);
    }

    if (filters.endDate) {
      filtered = filtered.filter(event => event.endDate <= filters.endDate);
    }

    return filtered;
  }, [events, debouncedSearch, filters.priority, filters.dateRange, filters.startDate, filters.endDate]);

  // Update parent component with filtered events
  useEffect(() => {
    onFilteredEvents(filteredEvents);
  }, [filteredEvents, onFilteredEvents]);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      priority: '',
      startDate: '',
      endDate: '',
      dateRange: ''
    });
  };

  const activeFiltersCount = Object.values(filters).filter(value => value.trim() !== '').length;

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Search & Filter</CardTitle>
          {activeFiltersCount > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-xs"
              >
                Clear All
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search Input */}
        <div className="space-y-2">
          <Label htmlFor="search">Search Activities</Label>
          <Input
            id="search"
            placeholder="Search by activity description..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="w-full"
          />
        </div>

        {/* Priority Filter */}
        <div className="space-y-2">
          <Label htmlFor="priority">Priority</Label>
          <Select
            value={filters.priority}
            onValueChange={(value) => handleFilterChange('priority', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="All priorities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="Independent Electoral Commission">
                Independent Electoral Commission
              </SelectItem>
              <SelectItem value="Internal Party Activity">
                Internal Party Activity
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Quick Date Range Filter */}
        <div className="space-y-2">
          <Label htmlFor="dateRange">Quick Date Filter</Label>
          <Select
            value={filters.dateRange}
            onValueChange={(value) => handleFilterChange('dateRange', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="All dates" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">Next 7 Days</SelectItem>
              <SelectItem value="month">Next 30 Days</SelectItem>
              <SelectItem value="past">Past Events</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Custom Date Range */}
        <div className="space-y-2">
          <Label>Custom Date Range</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <Label htmlFor="startDate" className="text-xs text-muted-foreground">
                From
              </Label>
              <Input
                id="startDate"
                type="date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="endDate" className="text-xs text-muted-foreground">
                To
              </Label>
              <Input
                id="endDate"
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="pt-2 border-t">
          <p className="text-sm text-muted-foreground">
            Showing {filteredEvents.length} of {events.length} activities
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
