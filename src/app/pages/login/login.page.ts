import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonCol, IonContent, IonGrid, IonHeader, IonRow, IonText, IonTitle, IonToolbar } from '@ionic/angular';

import { environment } from '../../../environments/environment';
import { ButtonComponent } from '../../components/buttons/button/button.component';
import { InputPasswordComponent } from '../../components/controls/input-password/input-password.component';
import { InputTextComponent } from '../../components/controls/input-text/input-text.component';
import { AppRoutes } from '../../constants/paths';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonText,
    InputTextComponent,
    InputPasswordComponent,
    ButtonComponent,
  ],
})
export class LoginPage {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  protected readonly mockLogin = environment.mockLogin;

  protected readonly form = inject(FormBuilder).nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  protected login(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Los errores de la API los muestra errorInterceptor.
    this.authService.login(this.form.getRawValue()).subscribe(() => {
      this.form.reset();
      void this.router.navigateByUrl(AppRoutes.home, { replaceUrl: true });
    });
  }
}
