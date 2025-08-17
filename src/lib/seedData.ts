import { predefinedActivities } from '@/data/predefinedActivities';
import { Event } from '@/types/event';

export async function seedPredefinedActivities(): Promise<void> {
  try {
    // Check if activities are already seeded
    const existingEvents = localStorage.getItem('calendar-events');
    if (existingEvents) {
      const events = JSON.parse(existingEvents);
      if (events.length > 0) {
        console.log('Activities already seeded');
        return;
      }
    }

    // Create events with proper IDs and timestamps
    const eventsToSeed: Event[] = predefinedActivities.map((activity, index) => ({
      ...activity,
      id: `predefined-${index + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));

    // Store in localStorage
    localStorage.setItem('calendar-events', JSON.stringify(eventsToSeed));
    
    console.log(`Successfully seeded ${eventsToSeed.length} predefined activities`);
  } catch (error) {
    console.error('Error seeding predefined activities:', error);
  }
}

export async function seedPredefinedActivitiesAPI(): Promise<void> {
  try {
    // Check if activities are already seeded by making a GET request
    const response = await fetch('/api/events');
    const result = await response.json();
    const existingEvents = result.success ? result.data : [];
    
    // Check if predefined activities are already seeded by looking for specific IDs
    const existingPredefinedIds = existingEvents
      .filter((event: Event) => event.id.startsWith('predefined-activity-'))
      .map((event: Event) => event.id);
    
    // Only seed activities that don't already exist
    const activitiesToSeed = predefinedActivities.filter((_, index) => {
      const id = `predefined-activity-${index + 1}`;
      return !existingPredefinedIds.includes(id);
    });

    if (activitiesToSeed.length === 0) {
      console.log('All predefined activities already seeded via API');
      return;
    }

    // Seed each missing activity via API
    for (let i = 0; i < activitiesToSeed.length; i++) {
      const activity = activitiesToSeed[i];
      const originalIndex = predefinedActivities.indexOf(activity);
      const eventData = {
        ...activity,
        id: `predefined-activity-${originalIndex + 1}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const postResponse = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });

      if (!postResponse.ok) {
        console.error(`Failed to seed activity: ${activity.description}`);
      }
    }

    console.log(`Successfully seeded ${activitiesToSeed.length} new predefined activities via API`);
  } catch (error) {
    console.error('Error seeding predefined activities via API:', error);
  }
}
