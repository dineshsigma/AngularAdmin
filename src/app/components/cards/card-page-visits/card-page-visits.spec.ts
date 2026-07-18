import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardPageVisits } from './card-page-visits';

describe('CardPageVisits', () => {
  let component: CardPageVisits;
  let fixture: ComponentFixture<CardPageVisits>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardPageVisits],
    }).compileComponents();

    fixture = TestBed.createComponent(CardPageVisits);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
