import type { User } from './user';

/** Cuerpo de la petición de login. */
export interface LoginRequest {
  username: string;
  password: string;
}

/** Respuesta esperada del endpoint de login. Ajústala al contrato de tu API. */
export interface AuthResponse {
  token: string;
  user: User;
}
