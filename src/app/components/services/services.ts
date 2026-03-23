import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  services = [
    { num: '01', title: 'Solar panels for home',     link: 'View Details' },
    { num: '02', title: 'Solar panels for industry', link: 'View Details' },
    { num: '03', title: 'Solar panels for chargers', link: 'View Details' },
    { num: '04', title: 'Wind power generator',      link: 'View Details' },
  ];
}
