
import { trackingReducer } from './tracking.reducer';
import { registrarClic } from './tracking.actions';
import { estadoInicialTracking } from './tracking.state';

describe('TrackingReducer', () => {

  it('debe devolver el estado inicial', () => {
    const estado = trackingReducer(undefined, { type: '@@init' });

    expect(estado).toEqual(estadoInicialTracking);
  });

  it('debe incrementar el contador al registrar un clic', () => {
    const nuevoEstado = trackingReducer(
      estadoInicialTracking,
      registrarClic({ etiqueta: 'boton_animacion' })
    );

    expect(nuevoEstado.contadores['boton_animacion']).toBe(1);
  });

  it('debe mantener contadores independientes por etiqueta', () => {
    let estado = trackingReducer(
      estadoInicialTracking,
      registrarClic({ etiqueta: 'boton_animacion' })
    );

    estado = trackingReducer(
      estado,
      registrarClic({ etiqueta: 'boton_prueba' })
    );

    expect(estado.contadores['boton_animacion']).toBe(1);
    expect(estado.contadores['boton_prueba']).toBe(1);
  });

  it('debe incrementar el mismo contador varias veces', () => {
    let estado = estadoInicialTracking;

    estado = trackingReducer(
      estado,
      registrarClic({ etiqueta: 'boton_animacion' })
    );

    estado = trackingReducer(
      estado,
      registrarClic({ etiqueta: 'boton_animacion' })
    );

    expect(estado.contadores['boton_animacion']).toBe(2);
  });

  it('no debe modificar el estado original', () => {
    const estadoOriginal = {
      contadores: {
        boton_animacion: 2
      }
    };

    const copiaOriginal = structuredClone(estadoOriginal);

    const nuevoEstado = trackingReducer(
      estadoOriginal,
      registrarClic({ etiqueta: 'boton_animacion' })
    );

    expect(estadoOriginal).toEqual(copiaOriginal);
    expect(nuevoEstado).not.toBe(estadoOriginal);
    expect(nuevoEstado.contadores).not.toBe(estadoOriginal.contadores);
    expect(nuevoEstado.contadores['boton_animacion']).toBe(3);
  });

});
