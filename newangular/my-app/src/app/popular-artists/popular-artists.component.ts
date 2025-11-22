import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-popular-artists',
  standalone: true,
  imports: [NgFor],
  templateUrl: './popular-artists.component.html',
  styleUrls: ['./popular-artists.component.css']
})
export class PopularArtistsComponent {
  artists = [
    {
      name: 'Arijit Singh',
      image: 'assets/arijit.jpg'
    },
    {
      name: 'Shreya Ghoshal',
      image: 'assets/shreya.jpg'
    },
    {
      name: 'Diljit Dosanjh',
      image: 'assets/diljit.jpg'
    },
    {
      name: 'Badshah',
      image: 'assets/badshah.jpg'
    },
    {
      name: 'Neha Kakkar',
      image: 'assets/neha.jpg'
    }
  ];
}
