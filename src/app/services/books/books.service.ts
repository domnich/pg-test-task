import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Book } from './book.type';

@Injectable({
  providedIn: 'root'
})
export class BooksService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getCharacters(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.apiUrl}books`);
  }

  getCharacterById(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}books/${id}`);
  }
}
