import { ChangeDetectionStrategy, Component, inject, OnInit, computed, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { SearchComponent } from '../../components/search/search.component';
import { CommonModule } from '@angular/common';
import * as BooksActions from '../../store/books/books.actions';
import { selectAllBooks, selectBooksLoading, selectBooksError } from '../../store/books/books.selectors';
import { filterBooks } from './search-books-rule';
import { BookItemComponent } from '../../components/book-item/book-item.component';
import { InfoComponent } from '../../components/info/info.component';
import { CustomButtonComponent } from '../../components/custom-button/custom-button.component';
import { AddToFavoriteComponent } from '../../components/add-to-favorite/add-to-favorite.component';
import { Router } from '@angular/router';

@Component({
  selector: 'list-page',
  standalone: true,
  imports: [SearchComponent, CommonModule, BookItemComponent, InfoComponent, CustomButtonComponent, AddToFavoriteComponent],
  templateUrl: './list-page.component.html',
  styleUrl: './list-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListPageComponent implements OnInit {
  private store = inject(Store);
  private router = inject(Router);
  private allBooks = toSignal(this.store.select(selectAllBooks), { initialValue: [] });
  private searchTerm = signal('');

  books = computed(() => filterBooks(this.allBooks(), this.searchTerm()));
  loading = toSignal(this.store.select(selectBooksLoading), { initialValue: false });
  error = toSignal(this.store.select(selectBooksError), { initialValue: null });

  ngOnInit(): void {
    this.store.dispatch(BooksActions.loadBooks());
  }

  onSearchChange(searchTerm: string): void {
    this.searchTerm.set(searchTerm);
  }

  /**
   * Standart way to impromve performance for the huge list of items
   * when we add only one event listener to the parent element
   * and then we use the data-id attribute to navigate to the details page
   * instead of adding event listener to each item
   * Did it to show the possible way to improve performance but it make no sense for this case
   * because we have only 10 items in the list
   */
  goToDetails(event: Event): void {
    event.stopPropagation();
    const target = event.target as HTMLElement;

    if (target?.tagName === 'BUTTON' && target.parentElement?.hasAttribute('data-id')) {
      const bookId = target.parentElement.getAttribute('data-id');
      this.navigateToDetails(bookId);
    }
  }

  private navigateToDetails(bookId: string | null): void {
    if (!bookId) {
      return;
    }

    this.router.navigate(['/book-details', bookId]);
  } 
}
