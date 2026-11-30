import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import { AssetPaths } from '../constants/paths';
import type { OptionMenu } from '../models/option-menu';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private readonly http = inject(HttpClient);

  /**
   * Opciones del menú lateral. Ahora salen de assets/data/menu.json; cambia la URL
   * si el menú tiene que venir de la API.
   */
  public getOptions(): Observable<OptionMenu[]> {
    return this.http.get<OptionMenu[]>(AssetPaths.menu);
  }
}
