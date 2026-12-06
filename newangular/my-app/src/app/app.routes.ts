import { Routes } from '@angular/router';
import { Top10TamilComponent } from './top10-tamil/top10-tamil.component';
import { AlbumsComponent } from './albums/albums.component';
import { ArtistsComponent } from './artists/artists.component';
import { CookiesComponent } from './cookies/cookies.component';
import { AdminComponent } from './admin/admin.component';
import { MsalGuard } from '@azure/msal-angular';
import { RoleGuard } from './CustomGuard';
import { AppComponent } from './app.component';

export const routes: Routes = [
  { path: '', redirectTo: 'top10-tamil', pathMatch: 'full' },
  { path: 'top10-tamil', component: Top10TamilComponent },
  { path: 'albums', component: Top10TamilComponent },
  { path: 'artists', component: Top10TamilComponent },
  { path: 'cookies', component: CookiesComponent},//, canActivate: [MsalGuard, RoleGuard] },
  { path: 'admin', component: AdminComponent },
  { path: '**', redirectTo: 'top10-tamil' }
];
