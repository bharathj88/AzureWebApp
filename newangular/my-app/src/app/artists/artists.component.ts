import { Component } from '@angular/core';

@Component({
  selector: 'app-artists',
  standalone: true,
  template: `<div class="route-page"><h2>Artists</h2><p>Content for Artists.</p></div>`,
  styles: [`.route-page { padding: 32px; color:black; }`]
})
export class ArtistsComponent {}
