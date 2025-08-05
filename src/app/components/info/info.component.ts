import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'info',
  standalone: true,
  imports: [],
  templateUrl: './info.component.html',
  styleUrl: './info.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InfoComponent {
  /**
   * Or can be done as content projection, like I did for custom-button component.
   * Did it in another way just to show that I know different ways.
   */
  text = input.required<string>();
}
