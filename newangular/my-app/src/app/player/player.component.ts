import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafeUrlPipe } from './safe-url.pipe';

@Component({
  selector: 'app-player',
  standalone: true,
  imports: [CommonModule, SafeUrlPipe],
  templateUrl: './player.component.html',
  styleUrls: ['./player.component.css']
})
export class PlayerComponent {
  @Input() videoId: string = '0AVLiBTIYx0'; // Default: Despacito

  get embedUrl(): string { 
    // Use YouTube's embed URL with modestbranding and no video controls for audio-like experience
    return `https://www.youtube.com/embed/${this.videoId}?autoplay=0&controls=1&modestbranding=1`;
  }
}
