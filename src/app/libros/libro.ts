export const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  leyendo: 'Leyendo',
  terminado: 'Terminado',
} as const;

export type EstadoLectura = keyof typeof ETIQUETAS_ESTADO;

export interface Libro {
  readonly id: string;
  readonly titulo: string;
  readonly autor: string;
  readonly estado: EstadoLectura;
}

export type DatosLibro = Omit<Libro, 'id'>;
