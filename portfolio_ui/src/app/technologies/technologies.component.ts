import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.scss'
})
export class TechnologiesComponent {
  groups = [
    {
      title: 'Backend',
      items: [
        { name: 'Python', icon: 'devicon-python-plain' },
        { name: 'Django', icon: 'devicon-django-plain' },
        { name: 'Node.js', icon: 'devicon-nodejs-plain' },
        { name: 'NestJS', icon: 'devicon-nestjs-plain' }
      ]
    },
    {
      title: 'Frontend',
      items: [
        { name: 'Angular', icon: 'devicon-angular-plain' },
        { name: 'TypeScript', icon: 'devicon-typescript-plain' },
        { name: 'JavaScript', icon: 'devicon-javascript-plain' },
        { name: 'Sass', icon: 'devicon-sass-original' }
      ]
    },
    {
      title: 'Narzędzia',
      items: [
        { name: 'Docker', icon: 'devicon-docker-plain' },
        { name: 'npm', icon: 'devicon-npm-original-wordmark' },
        { name: 'Figma', icon: 'devicon-figma-plain' },
        { name: 'VS Code', icon: 'devicon-vscode-plain' }
      ]
    }
  ];
}
