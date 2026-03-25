import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MEGComponent } from './meg.component';

describe('MEGComponent', () => {
  let component: MEGComponent;
  let fixture: ComponentFixture<MEGComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MEGComponent]
    });
    fixture = TestBed.createComponent(MEGComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
