import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../core/auth';
import { MessagesComponent } from '../messages/messages.component';
import { CvComponent } from "../cv/cv.component";
import { SkillsComponent } from "../skills/skills.component";
import { ProjectsComponent } from "../projects/projects.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MessagesComponent, CvComponent, SkillsComponent, ProjectsComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  activeRoute = 'projects';
  isSidebarOpen = false;

  menuItems = [
    { id: 'projects', label: 'Projects', icon: '📁' },
    { id: 'skills', label: 'Skills', icon: '🎯' },
    { id: 'cv', label: 'CV', icon: '📄' },
    { id: 'messages', label: 'Messages', icon: '✉️' }
  ];

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  setActiveRoute(routeId: string) {
    this.activeRoute = routeId;
    // Close sidebar on mobile after selecting a route
    if (window.innerWidth <= 768) {
      this.isSidebarOpen = false;
    }
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}