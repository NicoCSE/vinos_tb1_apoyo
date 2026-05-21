import { TestBed } from '@angular/core/testing';

import { CellarService } from './cellar';

describe('Cellar', () => {
  let service: CellarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CellarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
