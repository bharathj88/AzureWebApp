import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { AiAgentService } from '../ai-agent.service';
import { MusicContextService } from '../music-context.service';

@Component({
  selector: 'app-ai-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatInputModule, MatIconModule],
  templateUrl: './ai-chat.component.html',
  styleUrls: ['./ai-chat.component.css']
})
export class AiChatComponent implements OnInit {
  input = '';
  messages: Array<{ from: 'user' | 'agent'; text: string }> = [];
  loading = false;

  constructor(
    private agent: AiAgentService,
    private musicContext: MusicContextService
  ) {}

  ngOnInit() {
    this.musicContext.songs$.subscribe();
    this.musicContext.youtubeResults$.subscribe();
  }

  send() {
    if (!this.input.trim()) return;
    const text = this.input.trim();
    const songs = this.musicContext.getSongsSnapshot();
    const youtubeResults = this.musicContext.getYoutubeResultsSnapshot();

    this.messages.push({ from: 'user', text });
    this.input = '';
    this.loading = true;
    this.agent.chat(text, songs, youtubeResults, text).subscribe({
      next: (res) => {
        const reply = res?.reply || JSON.stringify(res);
        this.messages.push({ from: 'agent', text: reply });

        if (res?.action === 'display_songs') {
          const nextSongs = Array.isArray(res?.songs) ? res.songs : [];
          const nextVideos = Array.isArray(res?.youtubeResults) ? res.youtubeResults : [];

          if (nextSongs.length) {
            this.musicContext.setSongs(nextSongs.map((song: any) => ({
              title: song.title || song.Title,
              artist: song.artist || song.Artist,
              imageurl: song.imageurl || song.albumArtUrl || song.imageUrl || '',
              url: song.url || song.audioUrl || '',
              raw: song
            })));
          }

          if (nextVideos.length) {
            this.musicContext.setYoutubeResults(nextVideos.map((video: any) => ({
              id: video.id || video.videoId,
              title: video.title || video.Title,
              description: video.description || '',
              thumbnail: video.thumbnail || video.thumb || { url: '' },
              channelTitle: video.channel || video.channelTitle || 'YouTube'
            })));
          }
        }

        this.loading = false;
      },
      error: (err) => {
        this.messages.push({ from: 'agent', text: 'Error contacting agent' });
        this.loading = false;
      }
    });
  }
}
