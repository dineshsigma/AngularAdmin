import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-admin',
  imports: [],
  templateUrl: './footer-admin.html',
  styleUrl: './footer-admin.css',
})
export class FooterAdmin {
   date = new Date().getFullYear();
  constructor() {}

  ngOnInit(): void {}
}
