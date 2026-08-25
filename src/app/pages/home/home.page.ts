import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonRow,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ContentCardComponent } from '../../components/content-card/content-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonRow,
    IonTitle,
    IonToolbar,
    ContentCardComponent
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  featured = this.data.getFeaturedAnnouncement();
  upcomingEvents = this.data.getEvents().slice(0, 3);
  announcementCount = this.data.getAnnouncements().length;
  eventCount = this.data.getEvents().length;

  constructor(private data: DataService, private router: Router) {}

  goToAnnouncement(id: number) {
    this.router.navigate(['/announcements', id]);
  }

  goToEvent(id: number) {
    this.router.navigate(['/events', id]);
  }

  goToAnnouncements() {
    this.router.navigate(['/announcements']);
  }

  goToEvents() {
    this.router.navigate(['/events']);
  }
}