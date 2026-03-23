import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { StatsComponent } from './components/stats/stats';
import { TrustComponent } from './components/trust/trust';
import { FeaturesComponent } from './components/features/features';
import { ServicesComponent } from './components/services/services';
import { TestimonialComponent } from './components/testimonial/testimonial';
import { CtaDarkComponent } from './components/cta-dark/cta-dark';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    StatsComponent,
    TrustComponent,
    FeaturesComponent,
    ServicesComponent,
    TestimonialComponent,
    CtaDarkComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
