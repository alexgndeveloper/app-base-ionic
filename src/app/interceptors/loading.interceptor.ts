import { HttpContextToken } from '@angular/common/http';
import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';

import { SystemService } from '../services/system.service';

/**
 * Marca una petición para que muestre el loading mientras dura:
 * http.get(url, { context: new HttpContext().set(SHOW_LOADING, true) })
 */
export const SHOW_LOADING = new HttpContextToken<boolean>(() => false);

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.context.get(SHOW_LOADING)) {
    return next(req);
  }

  const systemService = inject(SystemService);
  systemService.showLoader();
  return next(req).pipe(finalize(() => systemService.hideLoader()));
};
