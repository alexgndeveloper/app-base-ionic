import { Component, input } from '@angular/core';
import type { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { IonIcon, IonInput, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-input-text',
  templateUrl: './input-text.component.html',
  imports: [ReactiveFormsModule, IonItem, IonInput, IonIcon],
})
export class InputTextComponent {
  public readonly control = input.required<FormControl<string>>();
  public readonly label = input.required<string>();
  public readonly labelPlacement = input<'fixed' | 'floating' | 'stacked' | 'start' | 'end'>('floating');
  public readonly type = input<'text' | 'email' | 'number' | 'tel' | 'url' | 'search'>('text');
  // Nombre del icono (registrado en icons.ts)
  public readonly iconName = input<string>();
  public readonly iconPosition = input<'start' | 'end'>('start');
  // Mensaje que se muestra cuando el campo es inválido y se ha tocado
  public readonly errorText = input<string>();
  public readonly clearInput = input(true);
  public readonly lines = input<'full' | 'inset' | 'none'>('none');
}
