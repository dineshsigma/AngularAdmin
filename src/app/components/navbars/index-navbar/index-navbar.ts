import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexDropdownComponent } from '../../dropdowns/index-dropdown/index-dropdown';
@Component({
  selector: 'app-index-navbar',
  imports: [CommonModule,IndexDropdownComponent],
  templateUrl: './index-navbar.html',
  styleUrl: './index-navbar.css',
})
export class IndexNavbar {
  navbarOpen = false;

  constructor() {}

  ngOnInit(): void {}

  setNavbarOpen() {
    this.navbarOpen = !this.navbarOpen;
  }

}
