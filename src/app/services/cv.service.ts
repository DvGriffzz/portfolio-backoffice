import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CvService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Upload/update CV
  uploadCv(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.api}/admin/cv`, formData);
  }

  // Check if CV exists (HEAD)
  checkCvExists(): Observable<any> {
    return this.http.head(`${this.api}/public/cv`, {
      observe: 'response'
    });
  }
}