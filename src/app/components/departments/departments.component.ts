import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DepartmentsService } from '../../services/departments.service';
import { Department } from '../../interfaces/department';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.html',
  standalone: false,
  styleUrls: ['./departments.scss'],
})
export class Departments implements OnInit {
  $departments: Observable<Department[]> | undefined;

  constructor(
    private departmentsService: DepartmentsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    //this.departmentsService.getDepartments().subscribe(departments => {
     // this.departments = departments;
   // });
    this.$departments = this.departmentsService.getDepartments();
  }

  goToDepartment(departmentId: number): void {
    this.router.navigate(['./timesheet', {id: departmentId}]);
  }
}
