import { Component } from '@angular/core';

@Component({
  selector: 'app-albums',
  standalone: true,
  template: `<div class="route-page"><h2>Albums</h2><p>Content for Albums.</p></div>`,
  styles: [`.route-page { padding: 32px; color: black; }`]
})
export class AlbumsComponent {}
