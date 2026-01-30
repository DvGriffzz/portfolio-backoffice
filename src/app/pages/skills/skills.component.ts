import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SkillsService } from '../../services/skills.service';
import { Skill, SkillRequest } from '../../models/skill.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements OnInit {

  skills: Skill[] = [];
  loading = false;
  error: string | null = null;

  // Add skill form
  showAddForm = false;
  newSkill: SkillRequest = { name: '', level: 'Beginner' };
  adding = false;

  levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  constructor(private skillsService: SkillsService) {}

  ngOnInit(): void {
    this.loadSkills();
  }

  loadSkills(): void {
    this.loading = true;
    this.error = null;

    this.skillsService.getAllSkills().subscribe({
      next: (skills) => {
        this.skills = skills;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading skills:', err);
        this.error = 'Failed to load skills.';
        this.loading = false;
      }
    });
  }

  openAddForm(): void {
    this.showAddForm = true;
    this.newSkill = { name: '', level: 'Beginner' };
  }

  closeAddForm(): void {
    this.showAddForm = false;
    this.newSkill = { name: '', level: 'Beginner' };
  }

  addSkill(): void {
    if (!this.newSkill.name.trim()) {
      alert('Please enter a skill name.');
      return;
    }

    this.adding = true;

    this.skillsService.addSkill(this.newSkill).subscribe({
      next: (skill) => {
        console.log('Skill added:', skill);
        this.skills.push(skill);
        this.adding = false;
        this.closeAddForm();
      },
      error: (err) => {
        console.error('Error adding skill:', err);
        alert('Failed to add skill. Please try again.');
        this.adding = false;
      }
    });
  }

  deleteSkill(id: number): void {
    if (!confirm('Are you sure you want to delete this skill?')) return;

    this.skillsService.deleteSkill(id).subscribe({
      next: () => {
        this.skills = this.skills.filter(s => s.id !== id);
      },
      error: (err) => {
        console.error('Error deleting skill:', err);
        alert('Failed to delete skill. Please try again.');
      }
    });
  }

  getLevelColor(level: string): string {
    switch (level) {
      case 'Beginner': return '#94a3b8';
      case 'Intermediate': return '#60a5fa';
      case 'Advanced': return '#a78bfa';
      case 'Expert': return '#10b981';
      default: return '#94a3b8';
    }
  }
}