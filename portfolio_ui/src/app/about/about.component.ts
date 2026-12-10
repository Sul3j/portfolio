import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

interface TimelineItem {
  date: string;
  title: string;
  place: string;
  note?: string;
  tags?: string[];
  now?: boolean;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  timeline: { title: string; icon: string; items: TimelineItem[] }[] = [
    {
      title: 'Doświadczenie zawodowe',
      icon: 'fa-solid fa-briefcase',
      items: [
        {
          date: '2024 – obecnie', now: true,
          title: 'Nauczyciel przedmiotów informatycznych', place: 'ZST Mikołów',
          tags: ['Bazy danych', 'Technologie webowe', 'Python']
        },
        {
          date: '2020 – obecnie', now: true,
          title: 'Web Developer', place: 'Freelance',
          tags: ['Strony firmowe', 'Aplikacje internetowe', 'WordPress']
        }
      ]
    },
    {
      title: 'Wykształcenie',
      icon: 'fa-solid fa-graduation-cap',
      items: [
        {
          date: '2024 – obecnie', now: true,
          title: 'Informatyka, studia II stopnia', place: 'WSTI Katowice',
          note: 'Specjalizacja: bezpieczeństwo sieci i systemów teleinformatycznych'
        },
        {
          date: '2020 – 2024',
          title: 'Informatyka, inżynier', place: 'WSTI Katowice',
          note: 'Specjalizacja: inżynieria oprogramowania'
        },
        {
          date: '2016 – 2020',
          title: 'Technik informatyk', place: 'ZST Mikołów'
        }
      ]
    }
  ];

  services = [
    { icon: 'fa-solid fa-layer-group', title: 'Aplikacje internetowe', text: 'Nowoczesne, responsywne i dopasowane do potrzeb użytkowników.' },
    { icon: 'fa-solid fa-building', title: 'Strony firmowe', text: 'Profesjonalne wizytówki, które dobrze prezentują działalność firmy.' },
    { icon: 'fa-solid fa-mobile-screen', title: 'Aplikacje mobilne', text: 'Na Androida i iOS, z naciskiem na wydajność i wygodę użytkowania.' },
    { icon: 'fa-brands fa-wordpress', title: 'Strony na CMS', text: 'Witryny oparte na WordPressie i innych systemach zarządzania treścią.' },
    { icon: 'fa-solid fa-chalkboard-user', title: 'Materiały edukacyjne', text: 'Kursy z programowania, baz danych i technologii informatycznych.' }
  ];
}
