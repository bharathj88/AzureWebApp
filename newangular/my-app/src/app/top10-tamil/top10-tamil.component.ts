import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { ScrollingModule } from '@angular/cdk/scrolling';
import {Song} from '../models/Songs';
import { SearchService } from '../search.service';
import { Subscription } from 'rxjs';
import { SongService } from '../Services/SongsService';
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { YoutubeService } from '../youtube.service';
import { PlayerComponent } from '../player/player.component';
import { MusicContextService } from '../music-context.service';

@Component({
  selector: 'app-top10-tamil',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule, MatCardModule, ScrollingModule, MatProgressSpinnerModule, PlayerComponent],
  templateUrl: 'top10-tamil.html',
  styleUrls: ['top10-tamil.css'],
  providers: [ { provide: SongService, useClass: SongService } ]
})
export class Top10TamilComponent implements OnInit, OnDestroy {
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  allSongs: any[] = [];
  songs: any[] = [];
  filteredSongs: Song[] = [];
  selectedCategory = 'Top 10 Tamil';
  routeTitle: string = '';
  currentSong: any = null;
  videoResults: any[] = [];
  selectedVideoId: string | null = null;
  searchTerm = '';
  private searchSub!: Subscription;
  private categorySub!: Subscription;
  isloggedin: any;
  loading = false;
  error: any;
  private categorySearchTerms: { [key: string]: string[] } = {
    'Top 10 Tamil': ['Tamil hit songs 2025', 'A.R. Rahman Tamil', 'Yuvan Shankar Raja songs', 'Anirudh Ravichander Tamil'],
    'Albums': ['Tamil cinema albums', 'Tamil movie soundtrack'],
    'Artists': ['Tamil music singers', 'Tamil singers 2025']
  };

  constructor(
    private route: ActivatedRoute,
    private searchService: SearchService,
    private songsService: SongService,
    private youtubeService: YoutubeService,
    private musicContext: MusicContextService
  ) {}

  ngOnInit() {
    this.loading = true;
    const segments = this.route.snapshot.url;
    if (segments && segments.length > 0) {
      this.routeTitle = segments[segments.length - 1].path.replace(/-/g, ' ');
      if (this.routeTitle.toLowerCase() === 'top10 tamil') {
        this.routeTitle = 'Top 10 Tamil';
      }
    } else {
      this.routeTitle = 'Top 10 Tamil';
    }

    this.musicContext.songs$.subscribe((songs) => {
      this.allSongs = (songs || []).map((song: any) => ({
        title: song.title || song.Title || 'Unknown title',
        artist: song.artist || song.Artist || 'Unknown artist',
        imageurl: song.imageurl || song.albumArtUrl || song.imageUrl || '',
        url: song.url || song.audioUrl || '',
        raw: song
      }));
      this.songs = this.filterSongs(this.allSongs);
    });

    this.musicContext.youtubeResults$.subscribe((results) => {
      this.videoResults = (results || []).map((video: any) => ({
        id: video.id || video.videoId,
        title: video.title || video.Title || 'Untitled video',
        description: video.description || '',
        thumbnail: video.thumbnail || video.thumbnails?.medium || video.thumb || { url: '' },
        channelTitle: video.channelTitle || video.channel || 'YouTube'
      }));
      this.selectedVideoId = this.videoResults[0]?.id || null;
    });

    this.selectedCategory = this.routeTitle;
    if (this.routeTitle === 'Top 10 Tamil') {
      this.routeTitle = 'Top 10 Tamil Songs';
    }

    this.categorySub = this.searchService.category$.subscribe(category => {
      this.selectedCategory = category;
      this.songs = this.filterSongs(this.allSongs);
      if (category === 'Top 10 Tamil') {
        this.routeTitle = 'Top 10 Tamil Songs';
      } else {
        this.routeTitle = `${category} Songs`;
      }
      this.performMeaningfulSearch(category);
    });

    this.searchSub = this.searchService.searchTerm$.subscribe(term => {
      this.searchTerm = term;
      if (term && term.trim().length && !this.isDefaultCategory(term)) {
        this.searchYoutube(term.trim());
      } else if (this.isDefaultCategory(term)) {
        // Do not clear results for default categories; let category subscription handle it
        return;
      } else {
        this.videoResults = [];
        this.selectedVideoId = null;
      }
    });

    this.loadTopTamil();
    this.performMeaningfulSearch(this.selectedCategory);
  }

  private performMeaningfulSearch(category: string) {
    const searchTerms = this.categorySearchTerms[category];
    if (searchTerms && searchTerms.length > 0) {
      const randomTerm = searchTerms[Math.floor(Math.random() * searchTerms.length)];
      this.searchYoutube(randomTerm);
    }
  }
  isDefaultCategory(term: string): boolean {
    return ['Top 10 Tamil', 'Albums', 'Artists'].includes(term);
  }

  loadTopTamil() {
    this.songsService.getLocalSongs().subscribe(
      (songs: any) => {
        this.allSongs = (songs || []).map((s: any) => ({
          title: s.Title || s.title,
          artist: s.Artist || s.artist,
          imageurl: s.albumArtUrl || s.imageurl || '',
          url: s.url || '',
          raw: s
        }));
        this.musicContext.setSongs(this.allSongs);
        this.songs = this.filterSongs(this.allSongs);
        if (!this.routeTitle) {
          this.routeTitle = 'Top 10 Tamil Songs';
        }
        this.loading = false;
      },
      (error: any) => {
        console.error('Error loading local songs', error);
        this.loading = false;
        this.error = error;
      }
    );
  }

  filterSongs(songs: any[]) {
    if (!songs) {
      return [];
    }
    if (this.selectedCategory === 'Top 10 Tamil') {
      return songs.slice(0, 10);
    }
    if (this.selectedCategory === 'Albums') {
      return songs.filter(song => song.raw?.Album);
    }
    if (this.selectedCategory === 'Artists') {
      return songs.filter(song => song.raw?.Artist);
    }
    return songs;
  }

  searchYoutube(term: string) {
    this.loading = true;
    this.youtubeService.searchVideos(term, 8).subscribe({
      next: (result: any) => {
        this.videoResults = (result.items || []).map((item: any) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnail: item.snippet.thumbnails?.medium || item.snippet.thumbnails?.default,
          channelTitle: item.snippet.channelTitle
        }));
        this.musicContext.setYoutubeResults(this.videoResults);
        this.loading = false;
      },
      error: (err: any) => {
        console.error('YouTube search error', err);
        this.error = 'Unable to fetch YouTube results. Check API key and quota.';
        this.loading = false;
      }
    });
  }

  selectVideo(video: any) {
    this.selectedVideoId = video.id;
    this.currentSong = null;
  }

  playSong(song: any) {
    this.error = null;
    if (!song?.url) {
      this.error = 'Audio URL is missing for this song.';
      return;
    }

    this.currentSong = song;
    this.selectedVideoId = null;
    if (this.audioPlayer?.nativeElement) {
      const audio = this.audioPlayer.nativeElement;
      audio.pause();
      audio.removeAttribute('src');
      const source = audio.querySelector('source');
      if (source) {
        source.src = song.url;
        source.type = 'audio/mpeg';
      } else {
        audio.src = song.url;
      }
      audio.load();
      audio.play().catch(err => {
        this.error = 'Unable to play this audio file. See console for details.';
        console.error('Audio play error', err);
      });
    }
  }

  ngOnDestroy() {
    if (this.searchSub) {
      this.searchSub.unsubscribe();
    }
    if (this.categorySub) {
      this.categorySub.unsubscribe();
    }
  }
}

