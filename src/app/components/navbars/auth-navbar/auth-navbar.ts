import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-navbar',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './auth-navbar.html',
  styleUrl: './auth-navbar.css',
})
export class AuthNavbar {
  navbarOpen = false;
  constructor() {}

  ngOnInit(): void {}

  setNavbarOpen() {
    this.navbarOpen = !this.navbarOpen;
  }
}
