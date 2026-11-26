import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioContacto } from './formulario-contacto/formulario-contacto';

@Component({
  imports: [RouterOutlet, FormularioContacto],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Formulario');
}
