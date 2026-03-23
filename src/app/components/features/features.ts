import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrl: './features.css'
})
export class FeaturesComponent {
  features = [
    {
      icon: '🛡',
      title: 'Layered security',
      desc: 'With layered security, we ensure the safety of every unit we produce.'
    },
    {
      icon: '✅',
      title: 'Quality control of each part',
      desc: 'Every part you see is chosen carefully for every detail.'
    },
    {
      icon: '💬',
      title: 'Reliable customer service',
      desc: 'Our customer service is available 24 hours a day, with qualified people.'
    },
    {
      icon: '📖',
      title: 'Maintenance manual book',
      desc: 'We provide a guidebook that helps you to ensure maximum use.'
    },
    {
      icon: '🚚',
      title: 'Delivered safely',
      desc: 'Every unit we send arrives safely and quickly, without any obstacles or drama.'
    },
    {
      icon: '🤖',
      title: 'Based on artificial intelligence',
      desc: 'You can control that also work artificial intelligence. It is very easy to use.'
    },
  ];
}
