import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Location } from '@angular/common';
import { CustomButtonComponent } from '../custom-button/custom-button.component';

@Component({
  selector: 'back-button',
  standalone: true,
  imports: [CustomButtonComponent],
  templateUrl: './back-button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BackButtonComponent {
  text = input<string>('← Back');
  
  private location = inject(Location);

  goBack(): void {
    this.location.back();
  }
}