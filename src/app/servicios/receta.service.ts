import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { FiltrosRecetas, RecetaDato, RecetaDetalle } from '../modelos/receta';
import { Pagina } from '../modelos/pagina';

@Service()
export class RecetaService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/recetas`;   // → /api/v1/recetas

  /** GET /recetas → la primera página, sin filtros (endpoint 1) */
  listar(): Observable<Pagina<RecetaDato>> {
    return this.http.get<Pagina<RecetaDato>>(this.url);
  }

  /** GET /recetas?page=…&size=…&dificultad=…&tiempoMax=…&vegetariano=true… (endpoint 1) */
  buscar(filtros: FiltrosRecetas, pagina: number): Observable<Pagina<RecetaDato>> {
    let params = new HttpParams()
      .set('page', pagina)
      .set('size', 20);

    if (filtros.dificultad) {
      params = params.set('dificultad', filtros.dificultad);
    }
    if (filtros.tiempoMax) {
      params = params.set('tiempoMax', filtros.tiempoMax);
    }
    if (filtros.vegetariano) {
      params = params.set('vegetariano', true);
    }
    if (filtros.sinGluten) {
      params = params.set('sinGluten', true);
    }
    if (filtros.rapido) {
      params = params.set('rapido', true);
    }
    if (filtros.economico) {
      params = params.set('economico', true);
    }

    return this.http.get<Pagina<RecetaDato>>(this.url, { params });
  }

  /** GET /recetas/{id} (endpoint 2) */
  obtener(id: number): Observable<RecetaDetalle> {
    return this.http.get<RecetaDetalle>(`${this.url}/${id}`);
  }

}
