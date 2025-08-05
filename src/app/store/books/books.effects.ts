import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, delay, shareReplay, withLatestFrom } from 'rxjs/operators';
import { BooksService } from '../../services/books/books.service';
import * as BooksActions from './books.actions';
import { selectAllBooks } from './books.selectors';
import { Store } from '@ngrx/store';

@Injectable()
export class BooksEffects {
  private actions$ = inject(Actions);
  private booksService = inject(BooksService);
  private store = inject(Store);

  loadBooks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BooksActions.loadBooks),
      withLatestFrom(this.store.select(selectAllBooks)),
      switchMap(([_, books]) => {
        if (books?.length > 0) {
          return of(BooksActions.loadBooksSuccess({ books }));
        } else {
          return this.booksService.getCharacters().pipe(
            // Just for test to show loading the loading state in the view on app start
            delay(500),
            map(books => BooksActions.loadBooksSuccess({ books })),
            catchError(error =>
              of(
                BooksActions.loadBooksFailure({
                  error: error.message || 'Failed to load books'
                })
              )
            )
          );
        }
      })
    )
  );
  
}