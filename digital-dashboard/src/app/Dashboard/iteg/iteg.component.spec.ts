import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ITEGComponent } from './iteg.component';

describe('ITEGComponent', () => {
  let component: ITEGComponent;
  let fixture: ComponentFixture<ITEGComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ITEGComponent]
    });
    fixture = TestBed.createComponent(ITEGComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
