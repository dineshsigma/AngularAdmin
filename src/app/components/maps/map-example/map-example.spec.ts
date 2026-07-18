import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapExample } from './map-example';

describe('MapExample', () => {
  let component: MapExample;
  let fixture: ComponentFixture<MapExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapExample],
    }).compileComponents();

    fixture = TestBed.createComponent(MapExample);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
