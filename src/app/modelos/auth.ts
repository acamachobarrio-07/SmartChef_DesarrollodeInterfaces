export interface LoginRequest {
  nombre: string;
  contraseña: string;
}


export interface RegistroUsuarioRequest {
  nombre: string;
  contraseña: string;
}


export interface TokenRespuesta {
  token: string;
}
