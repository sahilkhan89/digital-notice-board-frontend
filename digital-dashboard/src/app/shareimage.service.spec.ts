import { TestBed } from '@angular/core/testing';

import { ShareimageService } from './shareimage.service';

describe('ShareimageService', () => {
  let service: ShareimageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShareimageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
