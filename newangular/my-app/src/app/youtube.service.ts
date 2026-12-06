import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

const YOUTUBE_API_KEY = 'AIzaSyCFJfbKV35iasY3uY0t1NR4ag_gAa3wFG8'; // Replace with your actual key
const YOUTUBE_SEARCH_URL = 'https://www.googleapis.com/youtube/v3/search';

@Injectable({ providedIn: 'root' })
export class YoutubeService {
  constructor(private http: HttpClient) {}

  searchVideos(query: string, maxResults = 10): Observable<any> {
    const params = new HttpParams()
      .set('part', 'snippet')
      .set('type', 'video')
      .set('q', query)
      .set('maxResults', maxResults.toString())
      .set('key', YOUTUBE_API_KEY);

    return this.http.get(YOUTUBE_SEARCH_URL, { params });
  }
}
