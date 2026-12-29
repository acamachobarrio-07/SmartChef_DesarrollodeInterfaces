import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import {
  BuscarPorIngredientesResponse,
  FiltrosRecetas,
  RecetaDato,
  RecetaDetalle,
  RecetaRequest
} from '../modelos/receta';
import { Pagina } from '../modelos/pagina';



@Service()
export class RecetaService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/recetas`;



  listar(): Observable<Pagina<RecetaDato>> {
    return this.http.get<Pagina<RecetaDato>>(this.url);
  }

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

  obtener(id: number): Observable<RecetaDetalle> {
    return this.http.get<RecetaDetalle>(`${this.url}/${id}`);
  }

  //crear receta
  crear(datos: RecetaRequest): Observable<RecetaDato> {
    return this.http.post<RecetaDato>(this.url, datos, {
    });
  }

  //update receta

  actualizar(id:number, datos: RecetaRequest): Observable<RecetaDato> {
    return this.http.put<RecetaDato>(`${this.url}/${id}`, datos, {
    });
  }

  // retirar una receta path
  cambiarEstado(id:number): Observable<void> {
    return this.http.patch<void>(`${this.url}/${id}`, {});
  }

  // buscar por ingrediente
  buscarPorIngredientes(ids:number[]):  Observable<BuscarPorIngredientesResponse[]>{
    return this.http.post<BuscarPorIngredientesResponse[]>(`${this.url}/buscar-por-ingredientes`,
       { idsIngredientes: ids });
  }
}
