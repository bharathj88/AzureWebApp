import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { ScrollingModule } from '@angular/cdk/scrolling';
//import songs from '../../assets/songs';
import {Song} from '../models/Songs';
import { SearchService } from '../search.service';
import { Subscription } from 'rxjs';
import { MsalService, MSAL_INSTANCE } from '@azure/msal-angular';
import { SongService } from '../Services/SongsService';
import { MatProgressSpinner } from "@angular/material/progress-spinner";
@Component({
  selector: 'app-top10-tamil',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, ScrollingModule, MatProgressSpinner],
  templateUrl: 'top10-tamil.html',
    styles: [`.route-page { padding: 32px; color: black; }`],
    styleUrls: ['top10-tamil.css'],
  providers: [ { provide: SongService, useClass: SongService } ]
})
export class Top10TamilComponent implements OnInit, OnDestroy {
  songs: any[] = [];
  filteredSongs: Song[] = [];
  routeTitle: string = '';
  private searchSub!: Subscription;
  isloggedin:any;
loading: any;
error: any;
  constructor(private route: ActivatedRoute, 
    private searchService: SearchService
    ,private songsService: SongService
  ) {
     
  }

  async ngOnInit() {
    this.loading = true;
    debugger;
    // Use ActivatedRoute snapshot to get the current route path
    const segments = this.route.snapshot.url;
    if (segments && segments.length > 0) {
      this.routeTitle = segments[segments.length - 1].path.replace(/-/g, ' ');
      if (this.routeTitle.toLowerCase() === 'top10 tamil') {
        this.routeTitle = 'Top 10 Tamil';
      }
    } else {
      this.routeTitle = 'Top 10 Tamil';
    }
    // this.searchSub = this.searchService.searchTerm$.subscribe(term => {
    //   this.filterSongs(term);
    // });
    await this.toptamil();
  }

  async toptamil()
  {
    this.songsService.getSongs('Top 10 Tamil').subscribe(
      (songs: any) => {
        // handle songs
        this.songs = songs;
        this.loading = false; 
        console.log(songs);
      },
      (error: any) => {
        // handle error
        console.error(error);
      }
    );
  }

  filterSongs(term: string) {
    if (!term) {
      this.filteredSongs = this.songs;
    } else {
      const lower = term.toLowerCase();
      // this.filteredSongs = this.songs.filter(song =>
      //   song.Title.toLowerCase().includes(lower) ||
      //   song.Artist.toLowerCase().includes(lower) ||
      //   song.Album.toLowerCase().includes(lower)
      // );
    } 
  }

  

  ngOnDestroy() {
    if (this.searchSub) this.searchSub.unsubscribe();
  }
}

