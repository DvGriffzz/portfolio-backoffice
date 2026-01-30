import { Component } from '@angular/core';
import { Auth } from '../../core/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';
  isLoading = false;

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  login() {
    this.error = '';
    this.isLoading = true;
    
    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.username = '';
        this.password = '';
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err: Error) => {
        this.error = err.message;
        this.password = '';
        this.isLoading = false;
      }
    });
  }
}