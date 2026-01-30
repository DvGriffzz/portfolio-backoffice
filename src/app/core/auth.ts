import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

interface LoginResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /** Logs in the user and returns the token as string */
  login(username: string, password: string): Observable<string> {
    this.logout();
    return this.http.post<LoginResponse>(`${this.api}/auth/login`, { username, password })
      .pipe(
        tap(res => {
          if (res.token) {
            this.saveToken(res.token);
            console.log('Logged in successfully! Token saved.');
          }
        }),
        map(res => {
          if (res.token) {
            return res.token;
          } else {
            throw new Error('Invalid username or password');
          }
        }),
        catchError((err: HttpErrorResponse) => {
          if (err.status === 401 || err.status === 403) {
            return throwError(() => new Error('Invalid username or password'));
          } else {
            return throwError(() => new Error('Server error. Please try again later.'));
          }
        })
      );
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}