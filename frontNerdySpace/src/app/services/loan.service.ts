import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Loan } from '../models/loan.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoanService {
  private apiUrl = `${environment.apiUrl}/api/loans`;

  constructor(private http: HttpClient) { }

  getLoans(): Observable<Loan[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.data)
    );
  }

  getLoan(id: string): Observable<Loan> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.data)
    );
  }

  createLoan(loan: Loan): Observable<Loan> {
    return this.http.post<any>(this.apiUrl, loan).pipe(
      map(response => response.data)
    );
  }

  updateLoan(id: string, loan: Loan): Observable<Loan> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, loan).pipe(
      map(response => response.data)
    );
  }

  deleteLoan(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
