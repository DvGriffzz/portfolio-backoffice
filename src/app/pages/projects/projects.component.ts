import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectsService } from '../../services/projects.service';
import { ProjectRequest, ProjectResponse } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit {

  projects: ProjectResponse[] = [];
  loading = false;
  error: string | null = null;
  editingProjectId: number | null = null;

  // Add project form
  showAddForm = false;
  newProject: ProjectRequest = { title: '', description: '', link: '' };
  selectedImage: File | null = null;
  imagePreview: string | null = null;
  adding = false;

  constructor(private projectsService: ProjectsService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading = true;
    this.error = null;

    this.projectsService.getAllProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading projects:', err);
        this.error = 'Failed to load projects.';
        this.loading = false;
      }
    });
  }

  openAddForm(): void {
    this.showAddForm = true;
    this.editingProjectId = null;
    this.newProject = { title: '', description: '', link: '' };
    this.selectedImage = null;
    this.imagePreview = null;
  }

  closeAddForm(): void {
    this.showAddForm = false;
    this.editingProjectId = null;
    this.newProject = { title: '', description: '', link: '' };
    this.selectedImage = null;
    this.imagePreview = null;
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
      }

      // Validate file size (e.g., max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB.');
        return;
      }

      this.selectedImage = file;
      this.imagePreview = null;
      // Create preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  addProject(): void {
    if (!this.newProject.title.trim()) {
      alert('Please enter a project title.');
      return;
    }

    if (!this.newProject.description.trim()) {
      alert('Please enter a project description.');
      return;
    }

    if (!this.selectedImage) {
      alert('Please select an image.');
      return;
    }

    this.adding = true;

    this.projectsService.createProject(this.newProject, this.selectedImage).subscribe({
      next: (project) => {
        console.log('Project added:', project);
        this.projects.unshift(project); // Add to beginning
        this.adding = false;
        this.closeAddForm();
      },
      error: (err) => {
        console.error('Error adding project:', err);
        alert('Failed to add project. Please try again.');
        this.adding = false;
      }
    });
  }

  deleteProject(id: number): void {
    if (!confirm('Are you sure you want to delete this project?')) return;

    this.projectsService.deleteProject(id).subscribe({
      next: () => {
        this.projects = this.projects.filter(p => p.id !== id);
      },
      error: (err) => {
        console.error('Error deleting project:', err);
        alert('Failed to delete project. Please try again.');
      }
    });
  }

  saveProject(): void {
    if (!this.newProject.title.trim()) {
      alert('Please enter a project title.');
      return;
    }

    if (!this.newProject.description.trim()) {
      alert('Please enter a project description.');
      return;
    }

    // CREATE
    if (this.editingProjectId === null) {

      if (!this.selectedImage) {
        alert('Please select an image.');
        return;
      }

      this.projectsService
        .createProject(this.newProject, this.selectedImage)
        .subscribe(project => {
          this.projects.unshift(project);
          this.closeAddForm();
        });

      return;
    }

    // UPDATE
    this.projectsService
      .updateProject(this.editingProjectId, this.newProject, this.selectedImage ?? undefined)
      .subscribe(updated => {
        const index = this.projects.findIndex(p => p.id === updated.id);
        this.projects[index] = updated;
        this.closeAddForm();
      });
  }


  openEditForm(project: ProjectResponse): void {
    this.showAddForm = true;
    this.editingProjectId = project.id;

    this.newProject = {
      title: project.title,
      description: project.description,
      link: project.link
    };

    this.selectedImage = null; // optional on update
    this.imagePreview = project.imageUrl ?? null;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}