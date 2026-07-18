import { Component } from '@angular/core';
import { UserDropdown } from '../../dropdowns/user-dropdown/user-dropdown';
@Component({
  selector: 'app-admin-navbar',
  imports: [UserDropdown],
  templateUrl: './admin-navbar.html',
  styleUrl: './admin-navbar.css',
})
export class AdminNavbar {}
