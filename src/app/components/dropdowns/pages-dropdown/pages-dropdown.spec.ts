import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagesDropdown } from './pages-dropdown';

describe('PagesDropdown', () => {
  let component: PagesDropdown;
  let fixture: ComponentFixture<PagesDropdown>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagesDropdown],
    }).compileComponents();

    fixture = TestBed.createComponent(PagesDropdown);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
