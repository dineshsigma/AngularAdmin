import { Component } from '@angular/core';
import { CardSettings } from '../../../components/cards/card-settings/card-settings';
import { CardProfile } from '../../../components/cards/card-profile/card-profile';

@Component({
  selector: 'app-settings',
  imports: [CardSettings,CardProfile],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {}
