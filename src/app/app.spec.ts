import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the books list at the home route', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement;

    expect(page?.querySelector('h1')?.textContent).toBe('Mis libros');
    expect(page?.querySelectorAll('li')).toHaveLength(2);
  });

  it('should validate the form and add a book to the list', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement!;
    const form = page.querySelector<HTMLFormElement>('form')!;
    const titulo = form.querySelector<HTMLInputElement>('#titulo')!;
    const autor = form.querySelector<HTMLInputElement>('#autor')!;
    const estado = form.querySelector<HTMLSelectElement>('#estado')!;

    titulo.value = '   ';
    titulo.dispatchEvent(new Event('input'));
    form.querySelector('button')!.click();
    await harness.fixture.whenStable();

    expect(form.querySelector('#titulo-error')).not.toBeNull();
    expect(form.querySelector('#autor-error')).not.toBeNull();
    expect(page.querySelectorAll('li')).toHaveLength(2);

    titulo.value = '  El olvido que seremos  ';
    titulo.dispatchEvent(new Event('input'));
    autor.value = 'Héctor Abad Faciolince';
    autor.dispatchEvent(new Event('input'));
    estado.value = 'terminado';
    estado.dispatchEvent(new Event('change'));
    form.querySelector('button')!.click();
    await harness.fixture.whenStable();

    const fila = page.querySelector('li:last-child')!;
    expect(page.querySelectorAll('li')).toHaveLength(3);
    expect(fila.querySelector('h2')?.textContent?.trim()).toBe('El olvido que seremos');
    expect(fila.textContent).toContain('Héctor Abad Faciolince');
    expect(fila.textContent).toContain('Terminado');
    expect(titulo.value).toBe('');
    expect(estado.value).toBe('pendiente');
  });

  it('should edit the selected book and discard unsaved changes on cancel', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement!;
    const form = page.querySelector<HTMLFormElement>('form')!;
    const titulo = form.querySelector<HTMLInputElement>('#titulo')!;
    const estado = form.querySelector<HTMLSelectElement>('#estado')!;
    const primerLibro = page.querySelector<HTMLButtonElement>('li:first-child button')!;
    const tituloOriginal = primerLibro.textContent!.trim();

    primerLibro.click();
    await harness.fixture.whenStable();

    expect(titulo.value).toBe(tituloOriginal);
    expect(estado.value).toBe('leyendo');

    titulo.value = 'Borrador';
    titulo.dispatchEvent(new Event('input'));
    form.querySelector<HTMLButtonElement>('button[type="button"]')!.click();
    await harness.fixture.whenStable();

    expect(titulo.value).toBe('');
    expect(primerLibro.textContent?.trim()).toBe(tituloOriginal);

    primerLibro.click();
    await harness.fixture.whenStable();

    titulo.value = 'Título actualizado';
    titulo.dispatchEvent(new Event('input'));
    estado.value = 'terminado';
    estado.dispatchEvent(new Event('change'));
    form.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await harness.fixture.whenStable();

    expect(page.querySelectorAll('li')).toHaveLength(2);
    expect(primerLibro.textContent?.trim()).toBe('Título actualizado');
    expect(primerLibro.closest('li')?.textContent).toContain('Terminado');
    expect(titulo.value).toBe('');
  });
});
