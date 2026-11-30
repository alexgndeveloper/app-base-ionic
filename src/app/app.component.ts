import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { App } from '@capacitor/app';
import { AlertController, IonApp, IonRouterOutlet, Platform } from '@ionic/angular';

import { MenuComponent } from './components/menu/menu.component';
import { AppRoutes } from './constants/paths';

// Pantallas en las que el botón atrás de Android pregunta si salir de la app.
const EXIT_ROUTES: string[] = [AppRoutes.home, AppRoutes.login];

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent],
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly alertController = inject(AlertController);

  constructor() {
    // Los overlays (alerts, modales) y el menú abierto tienen más prioridad,
    // así que el botón atrás los cierra antes de llegar aquí.
    inject(Platform).backButton.subscribeWithPriority(10, () => {
      const path = this.router.url.split(/[?#]/)[0];
      if (EXIT_ROUTES.includes(path)) {
        void this.confirmExit();
      } else {
        this.location.back();
      }
    });
  }

  private async confirmExit(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Salir de la aplicación',
      message: '¿Quieres cerrar la aplicación?',
      backdropDismiss: false,
      buttons: [
        { text: 'No', role: 'cancel' },
        { text: 'Salir', handler: () => void App.exitApp() },
      ],
    });
    await alert.present();
  }
}
