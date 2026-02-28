import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Data } from './servicios/data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  personajes: Array<any> = [];

  constructor(private dataService: Data) {
    this.imprimirPersonajes();
  }

  imprimirPersonajes() {
    this.dataService.obtenerPersonajes().subscribe((config) => {
      this.personajes = config;
      console.log(this.personajes);
    });
  }
}
