import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessagesService } from '../../services/messages.service';
import { ContactMessage } from '../../models/contact-message.model';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss']
})
export class MessagesComponent implements OnInit {

  messages: ContactMessage[] = [];

  loading = false;              
  error: string | null = null; 

  // Reply modal state
  showReplyModal = false;
  replyTo: ContactMessage | null = null;
  replySubject = '';
  replyText = '';
  sendingReply = false;

  constructor(private messagesService: MessagesService) {}

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages(): void {
    this.loading = true;
    this.error = null;

    this.messagesService.getAllMessages().subscribe({
      next: (messages) => {
        this.messages = messages;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading messages:', err);
        this.error = 'Failed to load messages.';
        this.loading = false;
      },
    });
  }

  openReplyModal(message: ContactMessage): void {
    this.replyTo = message;
    this.replySubject = `Re: Contact from ${message.name}`;
    this.replyText = `Hi ${message.name},\n\nThank you for reaching out.\n\n`;
    this.showReplyModal = true;
  }

  closeReplyModal(): void {
    this.showReplyModal = false;
    this.replyTo = null;
    this.replySubject = '';
    this.replyText = '';
  }

  sendReply(): void {
    if (!this.replyTo || !this.replySubject.trim() || !this.replyText.trim()) return;

    this.sendingReply = true;

    this.messagesService.sendEmail({
      to: this.replyTo.email,
      subject: this.replySubject,
      text: this.replyText
    }).subscribe({
      next: (response) => {
        console.log('Email sent:', response);
        this.sendingReply = false;
        this.closeReplyModal();
        this.loadMessages();
      },
      error: (err) => {
        console.error('Error sending email:', err);
        alert('Failed to send email. Please try again.');
        this.sendingReply = false;
      }
    });
  }

  deleteMessage(id: number): void {
    if (!confirm('Are you sure you want to delete this message?')) return;

    this.messagesService.deleteMessage(id).subscribe({
      next: () => {
        this.messages = this.messages.filter(m => m.id !== id);
      },
      error: (err) => {
        console.error('Error deleting message:', err);
        alert('Failed to delete message. Please try again.');
      }
    });
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
