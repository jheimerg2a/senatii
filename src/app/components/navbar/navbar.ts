import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',   // ← sin "component"
  styleUrl: './navbar.css'         // ← sin "component"
})
export class NavbarComponent {
  navLinks = [
    { label: 'Home',     href: '#' },
    { label: 'About Us', href: '#' },
    { label: 'Features', href: '#' },
    { label: 'Services', href: '#' },
    { label: 'Contact',  href: '#' },
  ];
}
