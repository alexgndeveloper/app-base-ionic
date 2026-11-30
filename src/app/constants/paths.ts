import { environment } from '../../environments/environment';

/** Rutas de navegación de la app. */
export const AppRoutes = {
  login: '/login',
  home: '/home',
} as const;

/** Endpoints de la API. */
export const ApiPaths = {
  login: `${environment.apiUrl}/auth/login`,
} as const;

/** Ficheros estáticos de la carpeta assets. */
export const AssetPaths = {
  menu: 'assets/data/menu.json',
} as const;
