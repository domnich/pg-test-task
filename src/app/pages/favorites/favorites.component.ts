import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { selectFavoriteBooks } from '../../store/books/books.selectors';
import { BookItemComponent } from '../../components/book-item/book-item.component';
import { InfoComponent } from '../../components/info/info.component';
import { Book } from '../../services/books/book.type';
import * as BooksActions from '../../store/books/books.actions';
import { AddToFavoriteComponent } from '../../components/add-to-favorite/add-to-favorite.component';

@Component({
  selector: 'favorites',
  standalone: true,
  templateUrl: './favorites.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BookItemComponent, InfoComponent, AddToFavoriteComponent]
})
export class FavoritesComponent {
  private store = inject(Store);
  favorites = toSignal(this.store.select(selectFavoriteBooks), { initialValue: [] });

  removeFromFavorites(book: Book): void {
    this.store.dispatch(BooksActions.toggleFavorite({ bookId: book.isbn }));
  }
}
