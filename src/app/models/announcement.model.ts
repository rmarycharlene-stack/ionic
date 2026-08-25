export type AnnouncementCategory = 'Emergency' | 'Important' | 'Urgent' | 'Normal';

export interface Announcement {
  id: number;
  title: string;
  subtitle: string;
  body: string;
  category: AnnouncementCategory;
  priority: 'Immediate' | 'Scheduled';
  date: string;
  audience: string;
  views: number;
  reactions: number;
  comments: number;
  acknowledgments: number;
  featured?: boolean;
}
