import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { IngredienteDato } from '../modelos/ingrediente';
import { Pagina } from '../modelos/pagina';

@Service()
export class IngredienteService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/ingredientes`;


  buscar(texto: string, pagina: number): Observable<Pagina<IngredienteDato>> {
    let params = new HttpParams()
      .set('page', pagina)
      .set('size', 20);

    if (texto) {
      params = params.set('texto', texto);
    }

    return this.http.get<Pagina<IngredienteDato>>(this.url, { params });
  }

}
