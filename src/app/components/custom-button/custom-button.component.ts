import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'custom-button',
  standalone: true,
  imports: [],
  templateUrl: './custom-button.component.html',
  styleUrl: './custom-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomButtonComponent {
  type = input<'primary' | 'secondary'>('primary');
  size = input<'small' | 'medium'>('small');
  fullWidth = input(false);
}