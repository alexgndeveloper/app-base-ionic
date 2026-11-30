import { addIcons } from 'ionicons';
import { homeOutline, keyOutline, logInOutline, logOutOutline, personOutline } from 'ionicons/icons';

/**
 * Registra los iconos de Ionicons que usa la app.
 * Con componentes standalone, Ionic solo muestra los iconos registrados, así que
 * añade aquí cualquier icono nuevo, también los que aparezcan en assets/data/menu.json.
 */
export function registerIcons(): void {
  addIcons({ homeOutline, keyOutline, logInOutline, logOutOutline, personOutline });
}
