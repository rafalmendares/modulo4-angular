
import { createAction, props } from '@ngrx/store';

export const registrarClic = createAction(
  '[Tracking] Registrar clic',
  props<{ etiqueta: string }>()
);
