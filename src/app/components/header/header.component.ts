import { Component, input, output } from '@angular/core';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonMenuButton, IonTitle, IonButton, IonIcon],
})
export class HeaderComponent {
  public readonly title = input<string>();
  // Muestra el botón de atrás
  public readonly backButton = input(true);
  // Muestra el botón del menú lateral
  public readonly menuButton = input(false);
  // Icono del botón de la derecha; si no se indica, no se muestra el botón
  public readonly iconButton = input<string>();
  // Texto accesible del botón de la derecha
  public readonly labelButton = input<string>();
  public readonly colorButton = input<string>();
  public readonly disabledButton = input(false);
  public readonly clickButton = output();
}
