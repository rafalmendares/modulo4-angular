
import { createReducer, on } from '@ngrx/store';
import { registrarClic } from './tracking.actions';
import {
  TrackingState,
  estadoInicialTracking
} from './tracking.state';

export const trackingReducer = createReducer(
  estadoInicialTracking,

  on(registrarClic, (state, { etiqueta }): TrackingState => ({
    ...state,
    contadores: {
      ...state.contadores,
      [etiqueta]: (state.contadores[etiqueta] || 0) + 1
    }
  }))
);
