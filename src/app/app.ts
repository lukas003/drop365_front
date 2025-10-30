import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div class="container">
        <a class="navbar-brand" routerLink="/">Drop365</a>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                <i class="bi bi-speedometer2 me-1"></i> Dashboard
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/users" routerLinkActive="active">
                <i class="bi bi-people me-1"></i> Users
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container py-3">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .nav-link {
      display: flex;
      align-items: center;
      padding: 0.5rem 1rem;
    }
    .nav-link i {
      font-size: 1.1rem;
    }
    .navbar-nav {
      justify-content: start;
      background-color: orange;
      list-style: none;
      display: flex;
    }
  `]
})
export class App {}
