import { Component, input } from '@angular/core';
import type { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { IonIcon, IonInput, IonInputPasswordToggle, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-input-password',
  templateUrl: './input-password.component.html',
  imports: [ReactiveFormsModule, IonItem, IonInput, IonInputPasswordToggle, IonIcon],
})
export class InputPasswordComponent {
  public readonly control = input.required<FormControl<string>>();
  public readonly label = input('Contraseña');
  public readonly labelPlacement = input<'fixed' | 'floating' | 'stacked' | 'start' | 'end'>('floating');
  // Nombre del icono (registrado en icons.ts)
  public readonly iconName = input<string>('key-outline');
  // Mensaje que se muestra cuando el campo es inválido y se ha tocado
  public readonly errorText = input<string>();
  // Muestra el botón para ver u ocultar la contraseña
  public readonly showToggle = input(true);
  public readonly lines = input<'full' | 'inset' | 'none'>('none');
}
