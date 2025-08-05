import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { Book } from '../../services/books/book.type';
import { CustomButtonComponent } from '../custom-button/custom-button.component';
import { Store } from '@ngrx/store';
import * as BooksActions from '../../store/books/books.actions';

@Component({
  selector: 'add-to-favorite',
  standalone: true,
  imports: [CustomButtonComponent],
  templateUrl: './add-to-favorite.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddToFavoriteComponent {
  book = input.required<Book>();
  private store = inject(Store);

  toggleFavorite(): void {
    this.store.dispatch(BooksActions.toggleFavorite({ bookId: this.book().isbn }));
  }
}