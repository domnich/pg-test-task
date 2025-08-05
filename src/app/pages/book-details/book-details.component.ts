import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { selectAllBooks, selectBooksLoading } from '../../store/books/books.selectors';
import { Store } from '@ngrx/store';
import { Book } from '../../services/books/book.type';
import { BookItemComponent } from '../../components/book-item/book-item.component';
import { BookAdditionalInformationComponent } from '../../components/book-additional-information/book-additional-information.component';
import { InfoComponent } from '../../components/info/info.component';
import { BackButtonComponent } from '../../components/back-button/back-button.component';
import { AddToFavoriteComponent } from '../../components/add-to-favorite/add-to-favorite.component';

@Component({
  selector: 'book-details',
  standalone: true,
  imports: [CommonModule, BookItemComponent, BookAdditionalInformationComponent, InfoComponent, BackButtonComponent, AddToFavoriteComponent],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookDetailsComponent {
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  private allBooks = toSignal(this.store.select(selectAllBooks), { initialValue: [] });
  book = computed(() => this.getCurrentBook(this.allBooks()));
  loading = toSignal(this.store.select(selectBooksLoading), { initialValue: false });

  private getCurrentBook(books: Book[]): Book | undefined {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return undefined;
    }

    return books.find(book => book.isbn === id);
  }
}
