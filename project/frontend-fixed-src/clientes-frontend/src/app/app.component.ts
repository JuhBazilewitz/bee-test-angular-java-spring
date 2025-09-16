import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div style="font-family: Arial, Helvetica, sans-serif; padding: 16px;">
      <h1>Clientes CRUD</h1>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
