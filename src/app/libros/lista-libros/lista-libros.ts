import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ETIQUETAS_ESTADO, type Libro } from '../libro';

@Component({
  selector: 'app-lista-libros',
  templateUrl: './lista-libros.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaLibros {
  readonly libros = input.required<readonly Libro[]>();
  readonly edicionSolicitada = output<Libro>();

  protected readonly etiquetasEstado = ETIQUETAS_ESTADO;

  protected editar(libro: Libro): void {
    this.edicionSolicitada.emit(libro);
  }
}
