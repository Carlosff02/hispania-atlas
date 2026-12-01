import { Component, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';

import { AppStore } from '../../core/state/app.store';
import { milestones } from '../../core/data/milestones';
import type { EpocaHito, Hito, TipoHito } from '../../core/models';

const CATEGORIAS: (TipoHito | 'Todos')[] = ['Todos', 'Historia', 'Arte', 'Infraestructura'];
const EPOCAS: (EpocaHito | 'Todas')[] = [
  'Todas',
  'Época Virreinal',
  'Siglo XIX',
  'Siglo XX',
  'Siglo XXI',
];

/**
 * Cronología de hitos históricos, artísticos y de infraestructura.
 *
 * Los filtros (categoría, época y país) son estado local (`signal`) del
 * componente; al navegar al mapa comparte el país seleccionado mediante
 * `AppStore.selectCountry`.
 */
@Component({
  selector: 'app-milestones',
  imports: [NgClass],
  templateUrl: './milestones.html',
})
export class Milestones {
  private readonly store = inject(AppStore);
  private readonly router = inject(Router);

  protected readonly categorias = CATEGORIAS;
  protected readonly epocas = EPOCAS;
  protected readonly filtro = signal<TipoHito | 'Todos'>('Todos');
  protected readonly epoca = signal<EpocaHito | 'Todas'>('Todas');
  protected readonly paisFiltro = signal<string>('Todos');
  private readonly _seleccionado = signal<Hito | null>(milestones[0] ?? null);

  protected readonly byCode = this.store.byCode;
  protected readonly paises = this.store.countries;

  /** Países ordenados alfabéticamente para el desplegable de filtro. */
  protected readonly paisesDisponibles = computed(() =>
    [...this.paises()].sort((a, b) => a.name.localeCompare(b.name, 'es')),
  );

  /** Lista resultante tras aplicar categoría, época y país. */
  protected readonly listaFiltrada = computed(() => {
    const cat = this.filtro();
    const ep = this.epoca();
    const pais = this.paisFiltro();
    return milestones.filter(
      (m) =>
        (cat === 'Todos' || m.type === cat) &&
        (ep === 'Todas' || m.epoca === ep) &&
        (pais === 'Todos' || m.country === pais),
    );
  });

  /**
   * Hito mostrado en el panel lateral: si el elegido manualmente quedó oculto
   * por los filtros activos, cae automáticamente al primero de la lista filtrada.
   */
  protected readonly seleccionado = computed(() => {
    const lista = this.listaFiltrada();
    const actual = this._seleccionado();
    if (actual && lista.includes(actual)) {
      return actual;
    }
    return lista[0] ?? null;
  });

  /** Índice (0-based) del hito activo dentro de la lista filtrada. */
  protected readonly indiceActivo = computed(() => {
    const s = this.seleccionado();
    return s ? this.listaFiltrada().indexOf(s) : -1;
  });

  protected readonly hayFiltros = computed(
    () => this.filtro() !== 'Todos' || this.epoca() !== 'Todas' || this.paisFiltro() !== 'Todos',
  );

  protected setFiltro(cat: TipoHito | 'Todos'): void {
    this.filtro.set(cat);
  }

  protected setEpoca(ep: EpocaHito | 'Todas'): void {
    this.epoca.set(ep);
  }

  protected setPaisFiltro(code: string): void {
    this.paisFiltro.set(code);
  }

  protected restablecerFiltros(): void {
    this.filtro.set('Todos');
    this.epoca.set('Todas');
    this.paisFiltro.set('Todos');
    this._seleccionado.set(milestones[0] ?? null);
  }

  protected seleccionar(hito: Hito): void {
    this._seleccionado.set(hito);
  }

  protected irAnterior(): void {
    const idx = this.indiceActivo();
    const lista = this.listaFiltrada();
    if (idx > 0) {
      this._seleccionado.set(lista[idx - 1]);
    }
  }

  protected irSiguiente(): void {
    const idx = this.indiceActivo();
    const lista = this.listaFiltrada();
    if (idx >= 0 && idx < lista.length - 1) {
      this._seleccionado.set(lista[idx + 1]);
    }
  }

  /** Selecciona el país del hito en el store y navega al mapa principal. */
  protected verEnMapa(code: string): void {
    const pais = this.byCode()[code] ?? null;
    if (!pais) return;
    this.store.selectCountry(pais);
    void this.router.navigate(['/explorar']);
  }

  protected contarCategoria(cat: TipoHito | 'Todos'): number {
    const ep = this.epoca();
    const pais = this.paisFiltro();
    return milestones.filter(
      (m) =>
        (cat === 'Todos' || m.type === cat) &&
        (ep === 'Todas' || m.epoca === ep) &&
        (pais === 'Todos' || m.country === pais),
    ).length;
  }

  protected contarEpoca(ep: EpocaHito | 'Todas'): number {
    const cat = this.filtro();
    const pais = this.paisFiltro();
    return milestones.filter(
      (m) =>
        (cat === 'Todos' || m.type === cat) &&
        (ep === 'Todas' || m.epoca === ep) &&
        (pais === 'Todos' || m.country === pais),
    ).length;
  }

  protected esPrimeroDeEpoca(index: number): boolean {
    const lista = this.listaFiltrada();
    return index === 0 || lista[index].epoca !== lista[index - 1].epoca;
  }

  protected esSeleccionado(hito: Hito): boolean {
    return this.seleccionado() === hito;
  }

  protected filterClass(cat: TipoHito | 'Todos'): string {
    const base = 'px-4 py-1 text-[13px] border transition-all whitespace-nowrap';
    return this.filtro() === cat
      ? `${base} bg-brass text-ink border-ink font-bold`
      : `${base} bg-paper-light border-paper-border text-ink hover:bg-paper-dark`;
  }

  protected epocaClass(ep: EpocaHito | 'Todas'): string {
    const base = 'px-3 py-1 text-[12px] border transition-all whitespace-nowrap';
    return this.epoca() === ep
      ? `${base} bg-vicblue text-paper-light border-ink font-bold`
      : `${base} bg-paper-light border-paper-border text-ink hover:bg-paper-dark`;
  }

  protected cardClass(hito: Hito): string {
    const base = 'p-5 cursor-pointer transition-all text-left w-full';
    return this.esSeleccionado(hito)
      ? `${base} bg-paper border-2 border-brass shadow-vic`
      : `${base} bg-paper-light border border-paper-border hover:border-brass`;
  }

  /** Nombre del país de un hito, o cadena vacía si el código no existe. */
  protected paisDe(hito: Hito): string {
    return this.byCode()[hito.country]?.name ?? '';
  }

  /** Región geográfica del país de un hito, si existe. */
  protected regionDe(hito: Hito): string {
    return this.byCode()[hito.country]?.region ?? '';
  }
}
