import { Component } from '@angular/core';

@Component({
  selector: 'app-cookies',
  standalone: true,
  template: `<div class="route-page"><h2>Cookies</h2><p>Content for Cookies.</p></div>`,
  styles: [`.route-page { padding: 32px; color: black; }`]
})
export class CookiesComponent {}
