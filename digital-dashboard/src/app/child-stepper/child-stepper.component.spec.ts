import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildStepperComponent } from './child-stepper.component';

describe('ChildStepperComponent', () => {
  let component: ChildStepperComponent;
  let fixture: ComponentFixture<ChildStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildStepperComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
