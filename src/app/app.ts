import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly buildSteps = signal([
    'Generate DEV build',
    'Generate PROD build',
    'Compare Bundle sizes',
    'Inspect dist folder',
  ]);
}
