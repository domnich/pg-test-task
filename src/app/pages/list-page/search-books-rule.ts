import { Book } from '../../services/books/book.type';

export function filterBooks(books: Book[], searchTerm: string): Book[] {
  const term = searchTerm.toLowerCase().trim();
  
  if (!term) {
    return books;
  }
  
  return books.filter(book => 
    book.name.toLowerCase().includes(term) ||
    book.authors.some(author => author.toLowerCase().includes(term))
  );
}
