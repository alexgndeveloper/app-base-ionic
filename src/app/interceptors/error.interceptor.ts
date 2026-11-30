import { HttpErrorResponse } from '@angular/common/http';
import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { SystemService } from '../services/system.service';

/**
 * Muestra un alert con el error de cualquier petición HTTP fallida.
 * Si la API responde 401 con sesión iniciada, cierra la sesión.
 * El error se vuelve a lanzar para que quien hizo la petición pueda reaccionar.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const systemService = inject(SystemService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        if (error.status === 401 && authService.isLoggedIn()) {
          authService.logout();
          void systemService.showAlert('Sesión caducada', 'Vuelve a iniciar sesión.');
        } else {
          void systemService.showAlert('Error', getErrorMessage(error));
        }
      }
      return throwError(() => error);
    }),
  );
};

/**
 * Obtiene el mensaje a mostrar: el campo `description` que devuelve la API si existe,
 * o uno genérico según el estado HTTP.
 */
export function getErrorMessage(error: HttpErrorResponse): string {
  const body: unknown = error.error;
  if (body && typeof body === 'object' && 'description' in body && typeof body.description === 'string') {
    return body.description;
  }
  if (error.status === 0) {
    return 'No se ha podido conectar con el servidor.';
  }
  return `El servidor ha respondido con un error (${error.status} ${error.statusText}).`;
}
