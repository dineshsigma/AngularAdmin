import { Component } from '@angular/core';
import { CardLineChart } from '../../../components/cards/card-line-chart/card-line-chart';
import { CardBarChart } from '../../../components/cards/card-bar-chart/card-bar-chart';
import { CardPageVisits } from '../../../components/cards/card-page-visits/card-page-visits';
import { CardSocialTraffic } from '../../../components/cards/card-social-traffic/card-social-traffic';

@Component({
  selector: 'app-dashboard',
  imports: [CardLineChart,CardBarChart,CardPageVisits,CardSocialTraffic],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
