import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  // ASP.NET Core Web API base URL (CORS enabled for http://localhost:4200)
  private apiUrl = 'http://localhost:5163/api/books';
  

  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  getBook(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  createBook(book: Book): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, book)
      .pipe(catchError(this.handleError));
  }

  updateBook(id: number, book: Book): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, book)
      .pipe(catchError(this.handleError));
  }

  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unexpected error occurred. Please try again later.';

    if (error.error instanceof ErrorEvent) {
      // Client-side / network error
      errorMessage = `Network Error: ${error.error.message}`;
    } else {
      // Backend returned an unsuccessful status code
      if (error.status === 409) {
        errorMessage = error.error?.message || 'Conflict: A book with this ISBN already exists.';
      } else if (error.status === 404) {
        errorMessage = error.error?.message || 'The requested book was not found.';
      } else if (error.status === 400 && error.error?.errors) {
        // ASP.NET Core Validation ProblemDetails format
        const validationErrors = Object.values(error.error.errors).flat();
        errorMessage = validationErrors.join(' ');
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else {
        errorMessage = `Server Error (${error.status}): ${error.message}`;
      }
    }
    return throwError(() => new Error(errorMessage));
  }
}
