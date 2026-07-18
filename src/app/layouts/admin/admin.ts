import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { AdminNavbar } from '../../components/navbars/admin-navbar/admin-navbar';
import { HeadersStats } from '../../components/headers/headers-stats/headers-stats';
import { FooterAdmin } from '../../components/footers/footer-admin/footer-admin';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [Sidebar,AdminNavbar,HeadersStats,FooterAdmin,RouterOutlet,CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {}
