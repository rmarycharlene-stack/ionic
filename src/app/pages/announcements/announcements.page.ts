import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonSearchbar, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonSearchbar, IonTitle, IonToolbar],
  templateUrl: './announcements.page.html',
  styleUrls: ['./announcements.page.scss']
})
export class AnnouncementsPage {
  searchQuery: string = '';
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Emergency', 'Important', 'Urgent', 'Normal'];
  announcements = [
    { category: 'Emergency', date: 'Aug 10, 2026', title: 'EMERGENCY TEST', description: 'EMERGENCY TEST', icon: '⚠️' },
    { category: 'Important', date: 'Aug 10, 2026', title: 'IMPORTANT TEST', description: 'IMPORTANT TEST', icon: '🚨' },
    { category: 'Urgent', date: 'Aug 10, 2026', title: 'URGENT TEST', description: 'URGENT TEST', icon: '⚡' },
    { category: 'Normal', date: 'Aug 12, 2026', title: 'Library Hours Extended', description: 'Library Announcement', icon: '📣' }
  ];

  get filteredAnnouncements() {
    return this.announcements.filter(item => {
      const matchesCategory = this.selectedCategory === 'All' || item.category.toLowerCase() === this.selectedCategory.toLowerCase();
      const query = this.searchQuery.toLowerCase();
      const matchesSearch = !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

}