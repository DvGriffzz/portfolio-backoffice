import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { ContactMessage, EmailRequest } from '../models/contact-message.model';

@Injectable({ providedIn: 'root' })
export class MessagesService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllMessages(): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>(`${this.api}/admin/messages`);
  }

  deleteMessage(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/admin/messages/${id}`);
  }

  sendEmail(emailRequest: EmailRequest): Observable<string> {
    return this.http.post(
      `${this.api}/send-email`,
      null,
      {
        params: {
          to: emailRequest.to,
          subject: emailRequest.subject,
          text: emailRequest.text
        },
        responseType: 'text'
      }
    );
  }
}
