import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { DatePipe, CommonModule } from '@angular/common';
import { Book } from '../../services/books/book.type';

@Component({
  selector: 'book-additional-information',
  standalone: true,
  imports: [DatePipe, CommonModule],
  templateUrl: './book-additional-information.component.html',
  styleUrl: './book-additional-information.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookAdditionalInformationComponent {
  book = input.required<Book>();
  authors = computed(() => this.book().authors.join(', '));
}