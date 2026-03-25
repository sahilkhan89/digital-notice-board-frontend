import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaticNoticeBoardComponent } from './static-notice-board.component';

describe('StaticNoticeBoardComponent', () => {
  let component: StaticNoticeBoardComponent;
  let fixture: ComponentFixture<StaticNoticeBoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StaticNoticeBoardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaticNoticeBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
