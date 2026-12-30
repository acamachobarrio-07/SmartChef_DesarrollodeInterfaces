import {inject, Service} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../environments/environment";
import {LoginRequest, RegistroUsuarioRequest, TokenRespuesta} from "../modelos/auth";
import {Observable} from "rxjs";

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/auth`;
  login(datos: LoginRequest): Observable<TokenRespuesta> {
    return this.http.post<TokenRespuesta>(`${this.url}/login`, datos);
  }

  registro(datos: RegistroUsuarioRequest): Observable<void> {
    return this.http.post<void>(`${this.url}/registro`, datos);
  }

  guardarToken(token: string) { localStorage.setItem('token', token); }
  token(): string | null { return localStorage.getItem('token'); }
  logueado(): boolean { return this.token() !== null; }
  cerrarSesion() { localStorage.removeItem('token'); }

  nombre(): string {
    const token = this.token();
    if (!token) return '';
    const json = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json).sub ?? '';
  }

  roles(): string[] {
    const token = this.token();
    if (!token) return [];
    const json = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'));
    const rol = JSON.parse(json).rol;
    return rol ? [rol] : [];
  }
  tieneRol(rol: string): boolean {
    return this.roles().includes(rol);
  }

  idUsuario(): number {
    const token = this.token();
    if (!token) return 0;
    const json = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json).id ?? 0;
  }

}
