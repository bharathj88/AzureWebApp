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
  { path: '**', component: Top10TamilComponent, canActivate: [MsalGuard]},//, RoleGuard] },
  { path: 'albums', component: AlbumsComponent}, //, canActivate: [MsalGuard, RoleGuard] },
  { path: 'artists', component: ArtistsComponent}, //, canActivate: [MsalGuard, RoleGuard] },
  { path: 'cookies', component: CookiesComponent},//, canActivate: [MsalGuard, RoleGuard] },
  // canActivate: [MsalGuard, RoleGuard] },
  { path: 'admin', component: AdminComponent }
];
