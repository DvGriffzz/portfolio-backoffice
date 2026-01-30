import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Skill, SkillRequest } from '../models/skill.model';

@Injectable({ providedIn: 'root' })
export class SkillsService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Get all skills (public endpoint)
  getAllSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${this.api}/public/skills`);
  }

  // Add new skill (admin endpoint)
  addSkill(skill: SkillRequest): Observable<Skill> {
    return this.http.post<Skill>(`${this.api}/admin/skills`, skill);
  }

  // Delete skill (admin endpoint)
  deleteSkill(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/admin/skills/${id}`);
  }
}