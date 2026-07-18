import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardSocialTraffic } from './card-social-traffic';

describe('CardSocialTraffic', () => {
  let component: CardSocialTraffic;
  let fixture: ComponentFixture<CardSocialTraffic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardSocialTraffic],
    }).compileComponents();

    fixture = TestBed.createComponent(CardSocialTraffic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
