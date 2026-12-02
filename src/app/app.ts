import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  //imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [RouterLink, RouterOutlet],
  standalone: true,
})
export class App {
  //protected readonly title = signal('mundia-app');
  email: string = 's.ilyass@mundiapolis.ma';
}
