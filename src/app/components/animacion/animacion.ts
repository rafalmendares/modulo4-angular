
import { Component } from '@angular/core';
import {
  trigger,
  state,
  style,
  transition,
  animate
} from '@angular/animations';

import { Store } from '@ngrx/store';
import { TrackingState } from '../../store/tracking.state';

@Component({
  selector: 'app-animacion',
  standalone: false,
  templateUrl: './animacion.html',
  styleUrl: './animacion.css',
  animations: [
    trigger('cambioEstado', [
      state('inactivo', style({
        transform: 'scale(1)',
        backgroundColor: '#2563eb'
      })),
      state('activo', style({
        transform: 'scale(1.2)',
        backgroundColor: '#16a34a'
      })),
      transition('inactivo <=> activo', [
        animate('500ms ease-in-out')
      ])
    ])
  ]
})
export class Animacion {
  estado = 'inactivo';

  contadores$;

  constructor(private store: Store<{ tracking: TrackingState }>) {
    this.contadores$ = this.store.select(
      state => state.tracking.contadores
    );
  }

  cambiarEstado(): void {
    this.estado =
      this.estado === 'inactivo' ? 'activo' : 'inactivo';
  }
}
