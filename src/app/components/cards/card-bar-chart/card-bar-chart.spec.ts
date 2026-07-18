import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardBarChart } from './card-bar-chart';

describe('CardBarChart', () => {
  let component: CardBarChart;
  let fixture: ComponentFixture<CardBarChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardBarChart],
    }).compileComponents();

    fixture = TestBed.createComponent(CardBarChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
