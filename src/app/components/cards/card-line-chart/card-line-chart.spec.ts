import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardLineChart } from './card-line-chart';

describe('CardLineChart', () => {
  let component: CardLineChart;
  let fixture: ComponentFixture<CardLineChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardLineChart],
    }).compileComponents();

    fixture = TestBed.createComponent(CardLineChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
