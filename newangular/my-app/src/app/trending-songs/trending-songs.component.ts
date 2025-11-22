import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-trending-songs',
  standalone: true,
  imports: [NgFor,RouterModule],
  
  templateUrl: './trending-songs.component.html',
  styleUrls: ['./trending-songs.component.css']
})
export class TrendingSongsComponent {
  trendingSongs = [
    {
      title: 'Courtside',
      artist: 'Karan Aujla, Signature By SB',
      image: 'src/assets/courtside.jpg'
    },
    {
      title: 'Jhol - Acoustic',
      artist: 'Maanu, Annural Khalid, Abdullah Siddiqui',
      image: 'src/assets/jhol.jpg'
    },
    {
      title: 'Qatal',
      artist: 'Guru Randhawa, Sanjoy, Gill Machhrai',
      image: 'src/assets/qatal.jpg'
    },
    {
      title: 'Minnalvala (From "Narivetta")',
      artist: 'Jakes Bejoy, Sid Sriram, Sithara Krishnakumar',
      image: 'src/assets/minnalvala.jpg'
    },
    {
      title: 'Laal Pari (From "Housefull 5")',
      artist: 'Yo Yo Honey Singh, Simar Kaur, Alfaaz',
      image: 'src/assets/laalpari.jpg'
    }
  ];
}
