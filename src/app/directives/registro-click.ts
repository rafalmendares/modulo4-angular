
import { Directive, ElementRef, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { registrarClic } from '../store/tracking.actions';

@Directive({
  selector: '[appRegistroClick]',
  standalone: false
})
export class RegistroClick {
  cantidadClics = 0;

  constructor(
    private elemento: ElementRef,
    private store: Store
  ) {}

  @HostListener('click')
  registrarClick(): void {
    this.cantidadClics++;

    const etiqueta = this.elemento.nativeElement
      .getAttribute('data-tracking');

    console.log('Clic registrado:', this.cantidadClics);
    console.log('Etiqueta de seguimiento:', etiqueta);

    if (etiqueta) {
      this.store.dispatch(registrarClic({ etiqueta }));
    }
  }
}
