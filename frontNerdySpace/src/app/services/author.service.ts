import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Author } from '../models/author.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthorService {
  private apiUrl = `${environment.apiUrl}/api/authors`;

  constructor(private http: HttpClient) { }

  getAuthors(): Observable<Author[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.data)
    );
  }

  getAuthor(id: string): Observable<Author> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.data)
    );
  }

  createAuthor(author: Author): Observable<Author> {
    return this.http.post<any>(this.apiUrl, author).pipe(
      map(response => response.data)
    );
  }

  updateAuthor(id: string, author: Author): Observable<Author> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, author).pipe(
      map(response => response.data)
    );
  }

  deleteAuthor(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
