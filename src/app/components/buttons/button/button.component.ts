import { Component, input } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  imports: [IonButton, IonIcon],
})
export class ButtonComponent {
  public readonly label = input<string>();
  // "primary" | "secondary" | "tertiary" | "success" | "warning" | "danger" | "light" | "medium" | "dark"
  public readonly color = input<string>('primary');
  public readonly type = input<'button' | 'reset' | 'submit'>('button');
  public readonly disabled = input(false);
  public readonly expand = input<'block' | 'full'>();
  public readonly fill = input<'clear' | 'default' | 'outline' | 'solid'>();
  public readonly shape = input<'round'>();
  public readonly size = input<'default' | 'large' | 'small'>();
  // Nombre del icono (registrado en icons.ts)
  public readonly iconName = input<string>();
  public readonly iconPosition = input<'start' | 'end' | 'icon-only'>('start');
}
