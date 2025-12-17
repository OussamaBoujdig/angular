import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/admin-dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'admin-dashboard',
    loadComponent: () => import('./features/dashboard/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    redirectTo: '/admin-dashboard',
    pathMatch: 'full'
  },
  {
    path: 'projects',
    loadComponent: () => import('./features/projects/projects-list/projects-list.component').then(m => m.ProjectsListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'projects/create',
    loadComponent: () => import('./features/projects/create-project/create-project.component').then(m => m.CreateProjectComponent),
    canActivate: [authGuard]
  },
  {
    path: 'projects/:id',
    loadComponent: () => import('./features/projects/project-detail/project-detail.component').then(m => m.ProjectDetailComponent),
    canActivate: [authGuard]
  },
  {
    path: 'sites',
    loadComponent: () => import('./features/sites/sites-list/sites-list.component').then(m => m.SitesListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'sites/create',
    loadComponent: () => import('./features/sites/create-site/create-site.component').then(m => m.CreateSiteComponent),
    canActivate: [authGuard]
  },
  {
    path: 'sites/:id',
    loadComponent: () => import('./features/sites/site-detail/site-detail.component').then(m => m.SiteDetailComponent),
    canActivate: [authGuard]
  },
  {
    path: 'managers',
    loadComponent: () => import('./features/managers/managers-list/managers-list.component').then(m => m.ManagersListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'managers/create',
    loadComponent: () => import('./features/managers/create-manager/create-manager.component').then(m => m.CreateManagerComponent),
    canActivate: [authGuard]
  },
  {
    path: 'managers/:id',
    loadComponent: () => import('./features/managers/manager-detail/manager-detail.component').then(m => m.ManagerDetailComponent),
    canActivate: [authGuard]
  },
  {
    path: 'incidents',
    loadComponent: () => import('./features/incidents/incidents-list/incidents-list.component').then(m => m.IncidentsListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'incidents/create',
    loadComponent: () => import('./features/incidents/create-incident/create-incident.component').then(m => m.CreateIncidentComponent),
    canActivate: [authGuard]
  },
  {
    path: 'observation/new',
    loadComponent: () => import('./features/observation/create-observation/create-observation.component').then(m => m.CreateObservationComponent),
    canActivate: [authGuard]
  },
  {
    path: 'observation/result',
    loadComponent: () => import('./features/observation/ai-result/ai-result.component').then(m => m.AiResultComponent),
    canActivate: [authGuard]
  },
  {
    path: 'reports',
    loadComponent: () => import('./features/reports/reports-list/reports-list.component').then(m => m.ReportsListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
