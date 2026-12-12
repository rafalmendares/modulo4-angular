
export interface TrackingState {
  contadores: {
    [etiqueta: string]: number;
  };
}

export const estadoInicialTracking: TrackingState = {
  contadores: {}
};
