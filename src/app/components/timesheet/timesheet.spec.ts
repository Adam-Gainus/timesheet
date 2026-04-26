import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Timesheet } from './timesheet.component';

describe('Timesheet', () => {
  let component: Timesheet;
  let fixture: ComponentFixture<Timesheet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Timesheet],
    }).compileComponents();

    fixture = TestBed.createComponent(Timesheet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
