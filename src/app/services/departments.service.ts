import { Injectable } from '@angular/core';
import { Department } from '../interfaces/department';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DepartmentsService {
  departments: Department[] = [
    { id: 1, name: 'Customer Success'},
    { id: 2, name: 'Sales'},
    { id: 3, name: 'Finance'},
  ];

  constructor() {}

  getDepartments(): Observable<Department[]> {
    return of(this.departments);
  }
}

