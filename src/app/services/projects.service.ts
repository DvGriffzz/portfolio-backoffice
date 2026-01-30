import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { ProjectRequest, ProjectResponse } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Get all projects (public endpoint)
  getAllProjects(): Observable<ProjectResponse[]> {
    return this.http.get<ProjectResponse[]>(`${this.api}/public/projects`);
  }

  // Create project with image (admin endpoint)
  createProject(request: ProjectRequest, image: File): Observable<ProjectResponse> {
    const formData = new FormData();
    
    // Add the project data as JSON blob
    const projectBlob = new Blob([JSON.stringify(request)], { type: 'application/json' });
    formData.append('data', projectBlob);
    
    // Add the image file
    formData.append('image', image);

    return this.http.post<ProjectResponse>(`${this.api}/admin/projects`, formData);
  }

  // Delete project (admin endpoint)
  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/admin/projects/${id}`);
  }

  updateProject(
    id: number,
    request: ProjectRequest,
    image?: File
  ): Observable<ProjectResponse> {

    const formData = new FormData();

    const projectBlob = new Blob(
      [JSON.stringify(request)],
      { type: 'application/json' }
    );
    formData.append('data', projectBlob);

    if (image) {
      formData.append('image', image);
    }

    return this.http.put<ProjectResponse>(
      `${this.api}/admin/projects/${id}`,
      formData
    );
  }
}