import { createAction, props } from '@ngrx/store';
import { Book } from '../../services/books/book.type';

export const loadBooks = createAction('[Books] Load Books');

export const loadBooksSuccess = createAction(
  '[Books] Load Books Success',
  props<{ books: Book[] }>()
);

export const loadBooksFailure = createAction(
  '[Books] Load Books Failure',
  props<{ error: string }>()
);

export const toggleFavorite = createAction(
  '[Books] Toggle Favorite',
  props<{ bookId: string }>()
);
