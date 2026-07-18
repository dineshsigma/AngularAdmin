import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableDropdown } from './table-dropdown';

describe('TableDropdown', () => {
  let component: TableDropdown;
  let fixture: ComponentFixture<TableDropdown>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableDropdown],
    }).compileComponents();

    fixture = TestBed.createComponent(TableDropdown);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
