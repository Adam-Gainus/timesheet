import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; 
import { FormControl, ValidatorFn, AbstractControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { DepartmentsService } from '../../services/departments.service';
import { EmployeeService } from '../../services/employee.service';
import { Department } from '../../interfaces/department';
import { Employee } from '../../interfaces/employee';

@Component({
  selector: 'app-timesheet',
  standalone: false,
  templateUrl: './timesheet.html',
  styleUrl: './timesheet.scss',
})
export class Timesheet implements OnInit {
  $departments: Observable<Department[]> | undefined;
  department!: Department;
  employeeNameFC = new FormControl('');
  employees: Employee[] = [];
  employeeId = 0;
  weekdays: string[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  constructor(
    private departmentsService: DepartmentsService,
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.$departments = this.departmentsService.getDepartments();

    this.$departments.pipe(
      switchMap(departments => {
        this.department = departments.find(dept => dept.id === +this.route.snapshot.params['id'])!;
        return this.employeeService.getEmployeeHoursByDepartment(this.department.id.toString());
      }),
      tap(employees => {
        this.employees = employees;
      })
    ).subscribe();
    this.employeeNameFC.setValidators(this.nameValidator());
    this.employeeNameFC.updateValueAndValidity();
  }

  addEmployee(): void {
    if (this.employeeNameFC.value) {
      this.employeeId++;

      this.employees.push({
        departmentId: this.department?.id.toString(),
        name: this.employeeNameFC.value,
        payRate: Math.floor(Math.random() * 50) + 50,
        monday: 0,
        tuesday: 0,
        wednesday: 0,
        thursday: 0,
        friday: 0,
        saturday: 0,
        sunday: 0
      });

      this.employeeNameFC.setValue('');
      this.employeeNameFC.updateValueAndValidity();
    }
  }

  nameValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      let error = null;
      if (this.employees && this.employees.length) {
        this.employees.forEach(employee => {
          if (employee.name.toLowerCase() === control.value.toLowerCase()) {
            error = {duplicate: true};
          }
        });
      }
      return error;
    };
  }

  getTotalHours(employee: Employee): number {
    return employee.monday + employee.tuesday + employee.wednesday
      + employee.thursday + employee.friday + employee.saturday + employee.sunday;
  }

  deleteEmployee(employee: Employee, index: number): void {
    if (employee.id) {
      this.employeeService.deleteEmployeeHours(employee);
    }

    this.employees.splice(index, 1);
  }

  submit(): void {
  this.employees.forEach(employee => {
    if (employee.id) {
      this.employeeService.updateEmployeeHours(employee);
    } else {
      this.employeeService.saveEmployeeHours(employee);
    }
  });

  this.router.navigate(['./departments']);
}

}
