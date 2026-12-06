// src/app/song.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../AuthService';
import { switchMap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SongService {
  private apiUrl = 'http://localhost:7079/api/GetSongs';
  private localUrl = 'http://localhost:3000/songs';

  constructor(private http: HttpClient, private auth: AuthService) {}

  // Original secured API call (keeps existing behavior)
  getSongs(category: string) {
    return this.auth.acquireToken(['api://27179d85-9fb8-4890-97d9-fdcd1a10b0d4/user_impersonation']).pipe(
      switchMap(result => {
        const token = result.accessToken;
        return this.http.get(this.apiUrl, {
          headers: { Authorization: `Bearer ${token}` },
          params: { category }
        });
      })
    );
  }

  // Local JSON server for development and quick UI mocking
  getLocalSongs(): Observable<any> {
    return this.http.get(this.localUrl);
  }
}