import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter, map, skip, startWith } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppRoutesLinks, getRouteTitlesList, PAGE_TITLES, ROUTES } from './header.constants';
import { NavLinkComponent } from '../nav-link/nav-link.component';
import { selectFavoriteBooks } from '../../store/books/books.selectors';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ NavLinkComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  PAGE_TITLES = PAGE_TITLES;
  ROUTES = ROUTES;
  private store = inject(Store);
  private router = inject(Router);
  private getRouteTitles = getRouteTitlesList();
 
  favorites = toSignal(this.store.select(selectFavoriteBooks), { initialValue: [] });
  currentTitle = computed(() => {
    const route = this.currentRoute() as AppRoutesLinks;
    return this.getRouteTitles.get(route) || PAGE_TITLES.BOOKS_LIST;
  });

  /**
   * All those manipulations with the router are unnecessary here.
   * Code can be much simpler for this case.
   * Just did it to show how it can be done like in example and also show my common knowledge of Angular.
   */
  private currentRoute = toSignal(
    this.router.events.pipe(
      skip(1),
      filter(event => event instanceof NavigationEnd),
      map((event: NavigationEnd) => this.getBaseRoute(event.url)),
      startWith(this.getBaseRoute(this.router.url))
    ),
    { initialValue: this.getBaseRoute(this.router.url) }
  );

  private getBaseRoute(url: string): string {
    const segments = url.split('/').filter(part => part.length > 0);
    return segments.length > 0 ? `/${segments[0]}` : '/';
  }
}
