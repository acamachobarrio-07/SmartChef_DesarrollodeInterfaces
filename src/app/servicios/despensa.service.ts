import {inject, Service} from "@angular/core";
import {HttpClient, HttpParams} from "@angular/common/http";
import {environment} from "../../environments/environment";
import {Observable} from "rxjs";
import {ActualizarDespensaRequest, DespensaDato} from "../modelos/despensa";

@Service()
export class DespensaService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/despensa`;

  listar(idUsuario: number): Observable<DespensaDato[]> {
    const params = new HttpParams().set('idUsuario', idUsuario);
    return this.http.get<DespensaDato[]>(this.url, { params });
  }

  guardar(idUsuario: number, idIngrediente: number, datos: ActualizarDespensaRequest): Observable<DespensaDato> {
    const params = new HttpParams().set('idUsuario', idUsuario);
    return this.http.put<DespensaDato>(`${this.url}/${idIngrediente}`, datos, { params });
  }

}
