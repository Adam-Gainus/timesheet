import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AngularFireModule } from '@angular/fire/compat';
import { CommonModule } from '@angular/common';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi  } from '@angular/common/http';
import { environment } from '../environment/environment';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';

import { App } from './app';
import { AppRoutingModule } from './modules/app-routing-module';
import { Departments } from './components/departments/departments.component';
import { Timesheet } from './components/timesheet/timesheet.component';
import { Analytics } from './components/analytics/analytics.component';
import { TopNavbarComponent } from './components/top-navbar/top-navbar.component'; 
import { AnalyticsTable } from './components/analytics-table/analytics-table.component';
import { MaterialModule } from './modules/material/material-module';

@NgModule({
  declarations: [App, Departments, Timesheet, Analytics, AnalyticsTable], 
  imports: [
    BrowserModule,
    CommonModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    MaterialModule,
    TopNavbarComponent,
    HttpClientModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFirestoreModule
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [App],
})
export class AppModule {}