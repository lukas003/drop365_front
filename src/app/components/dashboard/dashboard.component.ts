import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container py-5 text-center">
      <h1 class="display-4 mb-4">Welcome to Drop365</h1>
      <p class="lead">Your application is ready to use!</p>
    </div>
  `,
  styles: []
})
export class DashboardComponent {}
