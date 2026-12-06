import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MusicContextService {
  private songsSubject = new BehaviorSubject<any[]>([]);
  private youtubeResultsSubject = new BehaviorSubject<any[]>([]);

  songs$ = this.songsSubject.asObservable();
  youtubeResults$ = this.youtubeResultsSubject.asObservable();

  setSongs(songs: any[]) {
    this.songsSubject.next(Array.isArray(songs) ? songs : []);
  }

  setYoutubeResults(results: any[]) {
    this.youtubeResultsSubject.next(Array.isArray(results) ? results : []);
  }

  getSongsSnapshot(): any[] {
    return this.songsSubject.value;
  }

  getYoutubeResultsSnapshot(): any[] {
    return this.youtubeResultsSubject.value;
  }
}
