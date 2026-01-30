import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { MessagesComponent } from './pages/messages/messages.component';
import { CvComponent } from './pages/cv/cv.component';
import { authGuard } from './core/guards/auth-guard';
import { SkillsComponent } from './pages/skills/skills.component';
import { ProjectsComponent } from './pages/projects/projects.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'messages', 
    component: MessagesComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'cv', 
    component: CvComponent,
    canActivate: [authGuard]
  },
  {
  path: 'skills',
  component: SkillsComponent,
  canActivate: [authGuard]
  },
  {
  path: 'projects',
  component: ProjectsComponent,
  canActivate: [authGuard]
  }
];