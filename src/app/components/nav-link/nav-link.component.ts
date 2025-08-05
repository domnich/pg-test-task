import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'nav-link',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-link.component.html',
  styleUrl: './nav-link.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavLinkComponent {
  link = input.required<string>();
  title = input.required<string>();
}
