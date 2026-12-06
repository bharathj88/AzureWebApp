import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiAgentService {
  private base = '/api/agent';
  constructor(private http: HttpClient) {}

  chat(
    message: string,
    songs: any[] = [],
    youtubeResults: any[] = [],
    searchQuery?: string
  ): Observable<any> {
    return this.http.post<any>(`${this.base}/chat`, {
      message,
      songs,
      youtubeResults,
      searchQuery: searchQuery || message
    });
  }
}
