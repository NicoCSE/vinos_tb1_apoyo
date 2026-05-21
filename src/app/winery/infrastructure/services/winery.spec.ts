import { TestBed } from '@angular/core/testing';

import { Winery } from './winery';

describe('Winery', () => {
  let service: Winery;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Winery);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
