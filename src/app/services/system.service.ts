import { Injectable, inject } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import type { AlertButton } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class SystemService {
  private readonly loadingController = inject(LoadingController);
  private readonly alertController = inject(AlertController);

  // Peticiones que han pedido el loading y aún no han terminado.
  private pendingLoaders = 0;
  private loading: Promise<HTMLIonLoadingElement> | null = null;

  /**
   * Muestra el loading. Si ya se está mostrando, lo reutiliza: solo se oculta
   * cuando se llama a hideLoader() tantas veces como a showLoader().
   * @param message Mensaje a mostrar en el loading
   */
  public showLoader(message = 'Cargando...'): void {
    this.pendingLoaders++;
    if (!this.loading) {
      this.loading = this.loadingController.create({ message }).then(async (loading) => {
        await loading.present();
        return loading;
      });
    }
  }

  /**
   * Oculta el loading cuando ya no queda ninguna petición pendiente.
   */
  public hideLoader(): void {
    if (this.pendingLoaders === 0) {
      return;
    }
    this.pendingLoaders--;
    if (this.pendingLoaders === 0 && this.loading) {
      const loading = this.loading;
      this.loading = null;
      void loading.then((element) => element.dismiss());
    }
  }

  /**
   * Muestra un alert con el título, el mensaje y los botones indicados.
   * @param header Título
   * @param message Mensaje (texto plano)
   * @param buttons Botones, por defecto uno de Aceptar
   */
  public async showAlert(
    header: string,
    message: string,
    buttons: (string | AlertButton)[] = ['Aceptar'],
  ): Promise<void> {
    const alert = await this.alertController.create({ header, message, buttons });
    await alert.present();
  }
}
