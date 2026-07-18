import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexNavbar } from './index-navbar';

describe('IndexNavbar', () => {
  let component: IndexNavbar;
  let fixture: ComponentFixture<IndexNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexNavbar],
    }).compileComponents();

    fixture = TestBed.createComponent(IndexNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
