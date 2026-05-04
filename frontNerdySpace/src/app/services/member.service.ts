import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Member } from '../models/member.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private apiUrl = `${environment.apiUrl}/api/members`;

  constructor(private http: HttpClient) { }

  getMembers(): Observable<Member[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.data)
    );
  }

  getMember(id: string): Observable<Member> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.data)
    );
  }

  createMember(member: Member): Observable<Member> {
    return this.http.post<any>(this.apiUrl, member).pipe(
      map(response => response.data)
    );
  }

  updateMember(id: string, member: Member): Observable<Member> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, member).pipe(
      map(response => response.data)
    );
  }

  deleteMember(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
