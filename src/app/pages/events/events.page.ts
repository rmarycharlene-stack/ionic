import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonSearchbar, IonContent, IonIcon } from '@ionic/angular';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { SchoolEvent } from '../../models/event.model';
import { ContentCardComponent } from '../../components/content-card/content-card.component';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonSearchbar,
    IonContent,
    IonIcon,
    ContentCardComponent
  ],
  templateUrl: './events.page.html',
  styleUrls: ['./events.page.scss']
})
export class EventsPage {
  searchTerm = '';
  results: SchoolEvent[] = [];

  constructor(private data: DataService, private router: Router) {
    this.applyFilter();
  }

  applyFilter() {
    this.results = this.data.searchEvents(this.searchTerm);
  }

  openEvent(id: number) {
    this.router.navigate(['/events', id]);
  }
}
