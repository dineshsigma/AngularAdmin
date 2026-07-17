import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthNavbar } from '../../components/navbars/auth-navbar/auth-navbar';
import { FooterSmall } from '../../components/footers/footer-small/footer-small';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth',
  imports: [RouterOutlet,AuthNavbar,FooterSmall,CommonModule],
  standalone: true,
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {}
