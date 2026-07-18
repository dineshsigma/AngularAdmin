import { Component } from '@angular/core';
import { Footer } from '../../components/footers/footer/footer';
import { AuthNavbar } from '../../components/navbars/auth-navbar/auth-navbar';
@Component({
  selector: 'app-landing',
  imports: [Footer,AuthNavbar],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {}
