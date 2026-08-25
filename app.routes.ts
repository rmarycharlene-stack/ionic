import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tabs/tabs.page').then(m => m.TabsPage),
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage)
      },
      {
        path: 'announcements',
        loadComponent: () =>
          import('./pages/announcements/announcements.page').then(m => m.AnnouncementsPage)
      },
      {
        path: 'announcements/:id',
        loadComponent: () =>
          import('./pages/announcement-detail/announcement-detail.page').then(
            m => m.AnnouncementDetailPage
          )
      },
      {
        path: 'events',
        loadComponent: () => import('./pages/events/events.page').then(m => m.EventsPage)
      },
      {
        path: 'events/:id',
        loadComponent: () =>
          import('./pages/event-detail/event-detail.page').then(m => m.EventDetailPage)
      }
    ]
  }
];
