// src/app/song.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../AuthService';
import { switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class SongService {
  private apiUrl = 'http://localhost:7079/api/GetSongs';

  constructor(private http: HttpClient, private auth: AuthService) {}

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
}