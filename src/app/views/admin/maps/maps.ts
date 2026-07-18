import { Component } from '@angular/core';
import { MapExample } from '../../../components/maps/map-example/map-example';

@Component({
  selector: 'app-maps',
  imports: [MapExample],
  templateUrl: './maps.html',
  styleUrl: './maps.css',
})
export class Maps {}
