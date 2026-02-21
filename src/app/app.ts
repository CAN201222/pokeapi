import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MiListaComponent } from './components/mi-lista/mi-lista';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MiListaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
