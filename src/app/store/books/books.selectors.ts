import { createFeatureSelector, createSelector } from '@ngrx/store';
import { BooksState } from './books.state';

export const selectBooksState = createFeatureSelector<BooksState>('books');

export const selectAllBooks = createSelector(
  selectBooksState,
  (state: BooksState) => state.books.map(book => ({
    ...book,
    isFavorite: state.favorites.includes(book.isbn)
  }))
);

export const selectBooksLoading = createSelector(
  selectBooksState,
  (state: BooksState) => state.loading
);

export const selectBooksError = createSelector(
  selectBooksState,
  (state: BooksState) => state.error
);

export const selectFavoriteBooks = createSelector(
  selectBooksState,
  (state: BooksState) =>
    state.books
      .filter(book => state.favorites.includes(book.isbn))
      .map(book => ({ ...book, isFavorite: true }))
);