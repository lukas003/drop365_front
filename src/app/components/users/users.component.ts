import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container py-5 text-center">
      <h1 class="display-4 mb-4">Welcome to Users</h1>
      <p class="lead">Users section coming soon!</p>
    </div>
  `,
  styles: []
})
export class UsersComponent {
    constructor() {
        console.log('Users component loaded');
    }
}
