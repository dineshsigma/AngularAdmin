import { Component } from '@angular/core';
import { Footer } from '../../components/footers/footer/footer';
import { AuthNavbar } from '../../components/navbars/auth-navbar/auth-navbar';

@Component({
  selector: 'app-profile',
  imports: [Footer,AuthNavbar],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {}
