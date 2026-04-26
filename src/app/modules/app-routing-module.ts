import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Departments } from '../components/departments/departments.component';
import { Timesheet } from '../components/timesheet/timesheet.component';
import { Analytics } from '../components/analytics/analytics.component';

const routes: Routes = [
  { path: '', redirectTo: 'departments', pathMatch: 'full' },
  { path: 'departments', component: Departments },
  { path: 'timesheet', component: Timesheet },
  { path: 'analytics', component: Analytics },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
