import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CounterComponent } from './ui/counter/counter';

@Component({
  selector: 'app-root',
  imports: [CounterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  parentCount = signal(5);  // Writable Signal für input
  receivedCount = signal(0); // Writable Signal für output
  sharedCount = signal(10);  // Writable Signal für model
}
