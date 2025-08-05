import { Component, ChangeDetectionStrategy, input, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Book } from '../../services/books/book.type';

@Component({
  selector: 'book-item',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './book-item.component.html',
  styleUrl: './book-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookItemComponent {  
  private router = inject(Router);
  
  book = input.required<Book>();
  authors = computed(() => this.book().authors.join(', '));

  goToDetails(): void {
    this.router.navigate(['/book-details', this.book().isbn]);
  }
}