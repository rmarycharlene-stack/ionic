import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Announcement } from '../../models/announcement.model';

@Component({
  selector: 'app-announcement-detail',
  standalone: true,
  imports: [CommonModule, IonBackButton, IonButtons, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar],
  templateUrl: './announcement-detail.page.html',
  styleUrls: ['./announcement-detail.page.scss']
})
export class AnnouncementDetailPage {
  announcement?: Announcement;

  constructor(route: ActivatedRoute, private data: DataService) {
    const id = Number(route.snapshot.paramMap.get('id'));
    this.announcement = this.data.getAnnouncementById(id);
  }
}