import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterSmall } from './footer-small';

describe('FooterSmall', () => {
  let component: FooterSmall;
  let fixture: ComponentFixture<FooterSmall>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterSmall],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterSmall);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
