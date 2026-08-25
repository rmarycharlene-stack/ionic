import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular';

// Reusable card used by Home, Announcements, and Events pages.
// This satisfies the "same card used for announcements/events" requirement.
@Component({
  selector: 'app-content-card',
  standalone: true,
  imports: [CommonModule, IonIcon],
  templateUrl: './content-card.component.html',
  styleUrls: ['./content-card.component.scss']
})
export class ContentCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() badgeText = '';
  @Input() badgeColor: 'danger' | 'warning' | 'medium' | 'primary' = 'primary';
  @Input() icon = 'megaphone-outline';
  @Input() date = '';
  @Input() location = '';
  @Output() open = new EventEmitter<void>();

  get accentClass(): string {
    return 'accent-' + this.badgeColor;
  }

  get iconEmoji(): string {
    switch (this.icon) {
      case 'alert-circle-outline': return '⚠️';
      case 'flash-outline': return '⚡';
      case 'star-outline': return '🚨';
      case 'calendar-outline': return '📅';
      default: return '📣';
    }
  }
}