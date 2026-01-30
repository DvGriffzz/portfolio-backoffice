import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvService } from '../../services/cv.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv.component.html',
  styleUrls: ['./cv.component.scss']
})
export class CvComponent implements OnInit {

  cvExists = false;

  loading = true;
  uploading = false;
  error: string | null = null;

  selectedFile: File | null = null;

  constructor(private cvService: CvService) {}

  ngOnInit(): void {
    this.checkCv();
  }

  checkCv(): void {
    this.loading = true;
    this.error = null;

    this.cvService.checkCvExists().subscribe({
      next: () => {
        this.cvExists = true;
        this.loading = false;
      },
      error: (err) => {
        this.cvExists = false;
        this.loading = false;
        if (err.status !== 404) {
          this.error = 'Failed to check CV status.';
        }
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    if (file.type !== 'application/pdf') {
      alert('Please select a PDF file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB.');
      return;
    }

    this.selectedFile = file;
  }

  uploadCv(): void {
    if (!this.selectedFile) return;

    this.uploading = true;
    this.error = null;

    this.cvService.uploadCv(this.selectedFile).subscribe({
      next: () => {
        this.uploading = false;
        this.selectedFile = null;
        this.checkCv();
      },
      error: () => {
        this.error = 'Failed to upload CV.';
        this.uploading = false;
      }
    });
  }

  openCv(): void {
    window.open(`${environment.apiUrl}/public/cv`, '_blank');
  }

  cancelUpload(): void {
    this.selectedFile = null;
  }
}