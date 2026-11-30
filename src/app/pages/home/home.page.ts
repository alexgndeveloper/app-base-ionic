import { Component, inject } from '@angular/core';
import { IonContent, IonText } from '@ionic/angular';

import { HeaderComponent } from '../../components/header/header.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [IonContent, IonText, HeaderComponent],
})
export class HomePage {
  protected readonly authService = inject(AuthService);
}
