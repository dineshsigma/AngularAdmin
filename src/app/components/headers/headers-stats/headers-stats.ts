import { Component } from '@angular/core';
import { CardStats } from '../../cards/card-stats/card-stats';
@Component({
  selector: 'app-headers-stats',
  imports: [CardStats],
  templateUrl: './headers-stats.html',
  styleUrl: './headers-stats.css',
})
export class HeadersStats {}
