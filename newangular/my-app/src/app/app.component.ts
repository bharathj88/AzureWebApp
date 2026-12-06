import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TrendingSongsComponent } from './trending-songs/trending-songs.component';
import { PopularArtistsComponent } from './popular-artists/popular-artists.component';
import { Top10TamilComponent } from './top10-tamil/top10-tamil.component';
import { SearchService } from './search.service';
import { Subscription } from 'rxjs';

// Import Angular Material modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule, NgClass } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MsalService, MSAL_INSTANCE } from '@azure/msal-angular';
import { msalConfig } from './auth-config';
import { PublicClientApplication } from '@azure/msal-browser';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { PlayerComponent } from "./player/player.component";
import { AiChatComponent } from './ai-chat/ai-chat.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, NgClass, MatProgressSpinnerModule,
    CommonModule, RouterOutlet, SidebarComponent, FormsModule,
    MatToolbarModule, MatFormFieldModule, MatInputModule,CommonModule,
    MatIconModule, MatButtonModule, PlayerComponent, AiChatComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
username: string = '';
  title = 'my-app';
  searchSongs = '';
  searchActive = false;
  loading = false;
  private loadingTimeout: any;
  private searchSub!: Subscription;
  private categorySub!: Subscription;
  private currentSearchTerm = '';
  private currentCategory = 'Top 10 Tamil';
 isLoggedIn: any;
 // Properly declare types for speech recognition to avoid TypeScript errors
 //private SpeechRecognition: typeof window.SpeechRecognition | typeof window.webkitSpeechRecognition | undefined;

 constructor(
    private searchService: SearchService,
    private msalService: MsalService
  ) {
    
  }

  // initial authentication after route guard successfully completed
  // the authentication with azure ad
  async ngOnInit() {
    this.categorySub = this.searchService.category$.subscribe(category => {
      this.currentCategory = category;
      if (!this.currentSearchTerm) {
        this.searchSongs = category;
      }
    });

    this.searchSub = this.searchService.searchTerm$.subscribe(term => {
      this.currentSearchTerm = term;
      this.searchSongs = term || this.currentCategory;
    });

    await this.msalService.instance.initialize();
    this.isLoggedIn = this.msalService.instance.getAllAccounts().length > 0;
    if (this.isLoggedIn) {
      console.log(this.msalService.instance.getAllAccounts()[0]);
      var account=this.msalService.instance.getAllAccounts()[0];
      this.msalService.instance.setActiveAccount(account);

      const accountUsername = this.msalService.instance.getAllAccounts()[0].username;
      this.username = typeof accountUsername === 'string' ? accountUsername.split('@')[0] : 'User';
      //await this.RedirectSongsList();
    }
  }

  login() {
    this.msalService.loginRedirect();
  }

  logout() {
    this.msalService.logoutRedirect();
  }

  onSearch() {
    if (this.searchSongs.trim()) {
      this.searchService.setSearchTerm(this.searchSongs);
    }
  }

  setLoading() {
    clearTimeout(this.loadingTimeout);
    this.loadingTimeout = setTimeout(() => {
      this.loading = false;
    }, 1500);
  }

  ngOnDestroy() {
    if (this.searchSub) this.searchSub.unsubscribe();
    if (this.categorySub) this.categorySub.unsubscribe();
    clearTimeout(this.loadingTimeout);
  }

  // This method is called when ngoninit is called
  // and it will redirect to the songs list
  // uses msalService to acquire token silently
  // and then calls the API to get the songs list 
//   async RedirectSongsList()
//   {
// this.msalService.acquireTokenSilent({
//   scopes: ['api://27179d85-9fb8-4890-97d9-fdcd1a10b0d4/user_impersonation']
// }).subscribe(result => {
//   const token = result.accessToken;
//   const data = {}; // Define your payload here
//   this.http.get('http://localhost:7079/api/GetSongs', {
//     headers: { Authorization: `Bearer ${token}` }
//   }).subscribe((object) => {
//     console.log('Data sent successfully',object.toString());
// });
// }, error => {
//   console.error('Error acquiring token', error);
// });
//   }
}
