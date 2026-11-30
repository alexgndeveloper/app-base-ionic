// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  // URL base de la API. Las peticiones a esta URL llevan el token de sesión.
  apiUrl: 'http://localhost:3000/api',
  // Modo de prueba: el login no llama a la API y acepta cualquier usuario y contraseña.
  // Ponlo a false para probar contra la API real en desarrollo.
  mockLogin: true,
};
