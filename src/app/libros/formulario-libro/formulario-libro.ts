import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  type OnChanges,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ETIQUETAS_ESTADO, type DatosLibro, type EstadoLectura, type Libro } from '../libro';

@Component({
  selector: 'app-formulario-libro',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-libro.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormularioLibro implements OnChanges {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  readonly libro = input<Libro | null>(null);
  readonly libroGuardado = output<DatosLibro>();
  readonly edicionCancelada = output<void>();

  protected readonly estados = Object.entries(ETIQUETAS_ESTADO);
  protected readonly formulario = this.formBuilder.group({
    titulo: ['', [Validators.required, Validators.pattern(/\S/)]],
    autor: ['', [Validators.required, Validators.pattern(/\S/)]],
    estado: this.formBuilder.control<EstadoLectura>('pendiente'),
  });

  ngOnChanges(): void {
    const libro = this.libro();

    if (libro) {
      const { titulo, autor, estado } = libro;
      this.formulario.reset({ titulo, autor, estado });
    } else {
      this.formulario.reset();
    }
  }

  protected guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const { titulo, autor, estado } = this.formulario.getRawValue();
    this.libroGuardado.emit({ titulo: titulo.trim(), autor: autor.trim(), estado });

    if (!this.libro()) {
      this.formulario.reset();
    }
  }
}
