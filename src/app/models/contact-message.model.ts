export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  replied?: boolean;
}

export interface EmailRequest {
  to: string;
  subject: string;
  text: string;
}