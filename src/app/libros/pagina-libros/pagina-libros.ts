import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormularioLibro } from '../formulario-libro/formulario-libro';
import type { DatosLibro, Libro } from '../libro';
import { ListaLibros } from '../lista-libros/lista-libros';

@Component({
  selector: 'app-pagina-libros',
  imports: [FormularioLibro, ListaLibros],
  templateUrl: './pagina-libros.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginaLibros {
  protected readonly libroEnEdicion = signal<Libro | null>(null);

  protected readonly libros = signal<readonly Libro[]>([
    {
      id: '1',
      titulo: 'Cien años de soledad',
      autor: 'Gabriel García Márquez',
      estado: 'leyendo',
    },
    {
      id: '2',
      titulo: 'La vorágine',
      autor: 'José Eustasio Rivera',
      estado: 'pendiente',
    },
  ]);

  protected guardarLibro(datos: DatosLibro): void {
    const libroEnEdicion = this.libroEnEdicion();

    if (libroEnEdicion) {
      this.libros.update((libros) =>
        libros.map((libro) =>
          libro.id === libroEnEdicion.id ? { ...libro, ...datos } : libro,
        ),
      );
      this.libroEnEdicion.set(null);
    } else {
      const libro: Libro = { id: crypto.randomUUID(), ...datos };
      this.libros.update((libros) => [...libros, libro]);
    }
  }
}
