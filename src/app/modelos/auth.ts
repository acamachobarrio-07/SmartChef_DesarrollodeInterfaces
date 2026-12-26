export interface LoginRequest { nombre: string; contraseña: string; }
export interface RegistroRequest { nombre: string; contraseña: string; }
export interface TokenRespuesta { token: string; }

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
