import { Component } from '@angular/core';
import { Footer } from '../../components/footers/footer/footer';
import { IndexNavbar } from '../../components/navbars/index-navbar/index-navbar';

@Component({
  selector: 'app-index',
  imports: [Footer,IndexNavbar],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index {}
