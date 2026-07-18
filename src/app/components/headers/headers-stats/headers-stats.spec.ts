import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadersStats } from './headers-stats';

describe('HeadersStats', () => {
  let component: HeadersStats;
  let fixture: ComponentFixture<HeadersStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadersStats],
    }).compileComponents();

    fixture = TestBed.createComponent(HeadersStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
