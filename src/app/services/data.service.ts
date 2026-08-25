import { Injectable } from '@angular/core';
import { Announcement } from '../models/announcement.model';
import { SchoolEvent } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  // Sample/static data — modeled after the real OLSHCO Digital Hub content.
  // No backend, no PHP/MySQL needed here per the activity instructions.
  private announcements: Announcement[] = [
    {
      id: 1,
      title: 'EMERGENCY TEST',
      subtitle: 'EMERGENCY TEST',
      body: 'This is a sample emergency announcement used to demonstrate the immediate-priority announcement flow for all authorized users.',
      category: 'Emergency',
      priority: 'Immediate',
      date: 'Aug 10, 2026',
      audience: 'All Authorized Users',
      views: 4,
      reactions: 2,
      comments: 1,
      acknowledgments: 1,
      featured: true
    },
    {
      id: 2,
      title: 'IMPORTANT TEST',
      subtitle: 'IMPORTANT TEST',
      body: 'This is a sample important announcement shared with all authorized users.',
      category: 'Important',
      priority: 'Immediate',
      date: 'Aug 10, 2026',
      audience: 'All Authorized Users',
      views: 2,
      reactions: 1,
      comments: 1,
      acknowledgments: 0
    },
    {
      id: 3,
      title: 'URGENT TEST',
      subtitle: 'URGENT TEST',
      body: 'This is a sample urgent announcement requiring quick attention from students and staff.',
      category: 'Urgent',
      priority: 'Immediate',
      date: 'Aug 10, 2026',
      audience: 'All Authorized Users',
      views: 6,
      reactions: 0,
      comments: 0,
      acknowledgments: 0
    },
    {
      id: 4,
      title: 'Library Hours Extended',
      subtitle: 'Library Announcement',
      body: 'The library will be open until 8 PM on weekdays for the rest of the semester.',
      category: 'Normal',
      priority: 'Scheduled',
      date: 'Aug 12, 2026',
      audience: 'Students',
      views: 12,
      reactions: 3,
      comments: 0,
      acknowledgments: 0
    }
  ];

  private events: SchoolEvent[] = [
    {
      id: 1,
      title: 'IMAGE TEST',
      description: 'panis',
      category: 'School Event',
      date: 'August 24, 2026',
      location: ''
    },
    {
      id: 2,
      title: 'test for event',
      description: 'test',
      category: 'School Event',
      date: 'August 26, 2026',
      location: 'test'
    },
    {
      id: 3,
      title: 'College Week',
      description: 'Week-long celebration with competitions.',
      category: 'School Event',
      date: 'September 20, 2026',
      location: 'OLSHCO Grounds'
    },
    {
      id: 4,
      title: 'Foundation Day',
      description: 'Annual foundation celebration.',
      category: 'School Event',
      date: 'October 10, 2026',
      location: 'Campus Grounds'
    }
  ];

  getAnnouncements(): Announcement[] {
    return this.announcements;
  }

  getFeaturedAnnouncement(): Announcement | undefined {
    return this.announcements.find(a => a.featured);
  }

  getAnnouncementById(id: number): Announcement | undefined {
    return this.announcements.find(a => a.id === id);
  }

  searchAnnouncements(query: string, category: string): Announcement[] {
    const q = query.trim().toLowerCase();
    return this.announcements.filter(a => {
      const matchesQuery = !q || a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q);
      const matchesCategory = category === 'All' || a.category === category;
      return matchesQuery && matchesCategory;
    });
  }

  getEvents(): SchoolEvent[] {
    return this.events;
  }

  getEventById(id: number): SchoolEvent | undefined {
    return this.events.find(e => e.id === id);
  }

  searchEvents(query: string): SchoolEvent[] {
    const q = query.trim().toLowerCase();
    return this.events.filter(e =>
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q)
    );
  }
}
