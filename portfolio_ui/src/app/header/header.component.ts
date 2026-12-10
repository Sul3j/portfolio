import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../shared/reveal.directive';
import { SOCIALS } from '../shared/socials';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  socials = SOCIALS;
  years = new Date().getFullYear() - 2020;
}
