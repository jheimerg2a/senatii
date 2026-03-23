import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trust',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trust.html',
  styleUrl: './trust.css'
})
export class TrustComponent {
  brands = [
    { name: 'Trendo',     icon: '🌿' },
    { name: 'Tesla Cygate', icon: '⚡' },
    { name: 'Business',   icon: '▪' },
    { name: 'headspace',  icon: '⬤' },
    { name: 'Medtronic',  icon: '' },
  ];
}
