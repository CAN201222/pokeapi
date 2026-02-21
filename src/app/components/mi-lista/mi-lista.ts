import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mi-lista',
  standalone: true,
  imports: [FormsModule],  // necesario para ngModel
  templateUrl: './mi-lista.html',
  styleUrl: './mi-lista.css'
})
export class MiListaComponent {
  items: string[] = [];
  nuevaTarea: string = '';

  agregarTarea() {
    if (this.nuevaTarea.trim()) {
      this.items.push(this.nuevaTarea.trim());
      this.nuevaTarea = '';  // limpia el input
    }
  }
}
