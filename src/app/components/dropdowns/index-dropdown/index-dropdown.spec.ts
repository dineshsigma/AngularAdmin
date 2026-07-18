import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexDropdown } from './index-dropdown';

describe('IndexDropdown', () => {
  let component: IndexDropdown;
  let fixture: ComponentFixture<IndexDropdown>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexDropdown],
    }).compileComponents();

    fixture = TestBed.createComponent(IndexDropdown);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
