import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationDropdown } from '../dropdowns/notification-dropdown/notification-dropdown';
import { UserDropdown } from '../dropdowns/user-dropdown/user-dropdown';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule,NotificationDropdown,UserDropdown],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
   collapseShow = "hidden";
  constructor() {}

  ngOnInit() {}
  toggleCollapseShow(classes:any) {
    this.collapseShow = classes;
  }
}
