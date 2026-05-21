import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPreservationItemComponent } from './new-preservation-item';

describe('NewPreservationItem', () => {
  let component: NewPreservationItemComponent;
  let fixture: ComponentFixture<NewPreservationItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewPreservationItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NewPreservationItemComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
