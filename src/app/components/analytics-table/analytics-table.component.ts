import { Component, OnInit, Input } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../interfaces/employee';

@Component({
  selector: 'app-analytics-table',
  standalone: false,
  templateUrl: './analytics-table.html',
  styleUrl: './analytics-table.scss',
})
export class AnalyticsTable implements OnInit {
@Input()
departmentId: string | undefined;

  weekdays: string[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  employees: Employee[] = [];
  employeeData: Employee[] = [
  {
    departmentId: '1',
    id: '1',
    name: 'a',
    payRate: 70,
    monday: 4,
    tuesday: 3,
    wednesday: 4,
    thursday: 5,
    friday: 6,
    saturday: 7,
    sunday: 6,
  },
  {
      departmentId: '1',
      id: '2',
      name: 'b',
      payRate: 63,
      monday: 4,
      tuesday: 3,
      wednesday: 4,
      thursday: 3,
      friday: 2,
      saturday: 1,
      sunday: 2,
    },
    {
      departmentId: '2',
      id: '3',
      name: 'c',
      payRate: 76,
      monday: 8,
      tuesday: 7,
      wednesday: 5,
      thursday: 4,
      friday: 9,
      saturday: 7,
      sunday: 5,
    },
    {
      departmentId: '3',
      id: '4',
      name: 'd',
      payRate: 56,
      monday: 3,
      tuesday: 4,
      wednesday: 5,
      thursday: 0,
      friday: 2,
      saturday: 3,
      sunday: 2,
    }
  ];

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.employees = this.getStaticEmployees();
    
  }

  private getStaticEmployees(): Employee[] {
    return this.employeeData.filter(employee => 
      employee.departmentId === this.departmentId
    );
  }

  getTotalHours(employee: Employee): number {
    return employee.monday + employee.tuesday + employee.wednesday
      + employee.thursday + employee.friday + employee.saturday + employee.sunday;
  }
}
