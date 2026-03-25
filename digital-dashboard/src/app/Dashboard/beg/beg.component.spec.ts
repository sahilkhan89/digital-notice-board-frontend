import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BEGComponent } from './beg.component';

describe('BEGComponent', () => {
  let component: BEGComponent;
  let fixture: ComponentFixture<BEGComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BEGComponent]
    });
    fixture = TestBed.createComponent(BEGComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
