import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CellarSummary } from './cellar-summary';

describe('CellarSummary', () => {
  let component: CellarSummary;
  let fixture: ComponentFixture<CellarSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CellarSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(CellarSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
