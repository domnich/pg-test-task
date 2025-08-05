import { createReducer, on } from '@ngrx/store';
import { BooksState, initialBooksState } from './books.state';
import * as BooksActions from './books.actions';

export const booksReducer = createReducer(
  initialBooksState,
  
  on(BooksActions.loadBooks, (state): BooksState => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(BooksActions.loadBooksSuccess, (state, { books }): BooksState => ({
    ...state,
    books,
    loading: false,
    error: null
  })),
  
  on(BooksActions.loadBooksFailure, (state, { error }): BooksState => ({
    ...state,
    loading: false,
    error
  })),
  
  on(BooksActions.toggleFavorite, (state, { bookId }): BooksState => ({
    ...state,
    favorites: state.favorites.includes(bookId)
      ? state.favorites.filter(id => id !== bookId)
      : [...state.favorites, bookId]
  }))
);