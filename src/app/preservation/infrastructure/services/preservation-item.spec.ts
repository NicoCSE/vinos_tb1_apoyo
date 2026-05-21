import { TestBed } from '@angular/core/testing';

import { PreservationItem } from './preservation-item';

describe('PreservationItem', () => {
  let service: PreservationItem;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PreservationItem);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
