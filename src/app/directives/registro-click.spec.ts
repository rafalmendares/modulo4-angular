
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appRegistroClick]',
  standalone: false
})
export class RegistroClick {
  cantidadClics = 0;

  constructor(private elemento: ElementRef) {}

  @HostListener('click')
  registrarClick(): void {
    this.cantidadClics++;

    const etiqueta = this.elemento.nativeElement.getAttribute('data-tracking');

    console.log('Clic registrado:', this.cantidadClics);
    console.log('Etiqueta de seguimiento:', etiqueta);
  }
}
