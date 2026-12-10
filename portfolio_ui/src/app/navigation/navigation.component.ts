import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss'
})
export class NavigationComponent {
  isMenuOpen = false;
  scrolled = false;
  active = '';

  links = [
    { id: 'about', label: 'O mnie' },
    { id: 'technologies', label: 'Technologie' },
    { id: 'projects', label: 'Projekty' }
  ];
  allLinks = [...this.links, { id: 'contact', label: 'Kontakt' }];

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 24;
    // sekcja, której górna krawędź minęła 40% wysokości okna
    const line = window.innerHeight * 0.4;
    let current = '';
    for (const l of this.allLinks) {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top <= line) current = l.id;
    }
    this.active = current;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isMenuOpen = false;
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 860) this.isMenuOpen = false;
  }
}
