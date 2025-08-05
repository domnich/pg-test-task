import { Book } from '../../services/books/book.type';

export interface BooksState {
  books: Book[];
  loading: boolean;
  error: string | null;
  favorites: string[];
}

export const initialBooksState: BooksState = {
  books: [],
  loading: false,
  error: null,
  favorites: []
};