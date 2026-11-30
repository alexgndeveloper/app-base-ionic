import { inject } from '@angular/core';
import type { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';

import { AppRoutes } from '../constants/paths';
import { AuthService } from '../services/auth.service';

/** Solo deja pasar con sesión iniciada; si no, redirige al login. */
export const authGuard: CanActivateFn = () => {
  return inject(AuthService).isLoggedIn() || inject(Router).parseUrl(AppRoutes.login);
};

/** Solo deja pasar sin sesión (pantalla de login); si no, redirige a home. */
export const guestGuard: CanActivateFn = () => {
  return !inject(AuthService).isLoggedIn() || inject(Router).parseUrl(AppRoutes.home);
};
