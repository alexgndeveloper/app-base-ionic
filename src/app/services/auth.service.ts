import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import type { Observable } from 'rxjs';
import { delay, of, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiPaths, AppRoutes } from '../constants/paths';
import { SHOW_LOADING } from '../interceptors/loading.interceptor';
import type { AuthResponse, LoginRequest } from '../models/auth';
import type { User } from '../models/user';

const TOKEN_KEY = 'accessToken';
const USER_KEY = 'user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  // La sesión se lee del almacenamiento al arrancar, así que sobrevive a recargas.
  private readonly tokenState = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private readonly userState = signal<User | null>(readStoredUser());

  public readonly token = this.tokenState.asReadonly();
  public readonly user = this.userState.asReadonly();
  public readonly isLoggedIn = computed(() => this.tokenState() !== null);

  /**
   * Inicia sesión y guarda el token y el usuario.
   * Con environment.mockLogin activo no llama a la API.
   */
  public login(credentials: LoginRequest): Observable<AuthResponse> {
    const request$ = environment.mockLogin
      ? this.mockLogin(credentials)
      : this.http.post<AuthResponse>(ApiPaths.login, credentials, {
          context: new HttpContext().set(SHOW_LOADING, true),
        });

    return request$.pipe(tap((response) => this.setSession(response)));
  }

  /**
   * Cierra la sesión y vuelve al login.
   */
  public logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.tokenState.set(null);
    this.userState.set(null);
    void this.router.navigateByUrl(AppRoutes.login, { replaceUrl: true });
  }

  private setSession({ token, user }: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.tokenState.set(token);
    this.userState.set(user);
  }

  /**
   * Login de prueba para desarrollo: acepta cualquier usuario y contraseña.
   */
  private mockLogin({ username }: LoginRequest): Observable<AuthResponse> {
    return of({ token: `mock-${Date.now()}`, user: { id: 1, username } }).pipe(delay(300));
  }
}

function readStoredUser(): User | null {
  const stored = localStorage.getItem(USER_KEY);
  if (!stored) {
    return null;
  }
  try {
    return JSON.parse(stored) as User;
  } catch {
    return null;
  }
}
