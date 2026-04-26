import { Component } from '@angular/core';
import { MaterialModule } from '../../modules/material/material-module';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-top-navbar',
  imports: [MaterialModule, RouterLink],
  templateUrl: './top-navbar.html',
  styleUrl: './top-navbar.scss',
})
export class TopNavbarComponent {
  
}