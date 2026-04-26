import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticsTable } from './analytics-table.component';

describe('AnalyticsTable', () => {
  let component: AnalyticsTable;
  let fixture: ComponentFixture<AnalyticsTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnalyticsTable],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyticsTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
