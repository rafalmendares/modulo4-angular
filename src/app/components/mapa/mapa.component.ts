import { Component } from '@angular/core';

@Component({
  selector: 'app-mapa',
  standalone: false,
  templateUrl: './mapa.component.html',
  styleUrl: './mapa.component.css'
})
export class MapaComponent {

  centro: [number, number] = [-87.2068, 14.0818];

  zoom = 12;

  mostrarMensaje = false;

  alternarMensaje(): void {
    this.mostrarMensaje = !this.mostrarMensaje;
  }
}