import { Component, ViewChild } from '@angular/core';
import { RouterModule, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TrendingSongsComponent } from '../trending-songs/trending-songs.component';
import { PopularArtistsComponent } from '../popular-artists/popular-artists.component';
import { Top10TamilComponent } from '../top10-tamil/top10-tamil.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { SearchService } from '../search.service';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterModule,
    TrendingSongsComponent,
    PopularArtistsComponent,
    Top10TamilComponent,
    RouterLink,
    RouterLinkActive,
    MatListModule,
    MatMenuModule,
    RouterOutlet,
    MatSidenavModule,CommonModule,MatIcon
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  isExpanded = true;
  showSubmenu: boolean = false;
  isShowing = false;
  showSubSubMenu: boolean = false;

  constructor(private searchService: SearchService) {}

  setCategory(category: string) {
    this.searchService.setSearchCategory(category);
  }

  mouseenter() {
    if (!this.isExpanded) {
      this.isShowing = true;
    }
  }

  mouseleave() {
    if (!this.isExpanded) {
      this.isShowing = false;
    }
  }
}
