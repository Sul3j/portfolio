import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

/** Dodaje klasę `is-visible`, gdy element wjedzie w widok (animacja z global `.reveal`). */
@Directive({
  selector: '[appReveal]',
  standalone: true,
  host: { class: 'reveal' }
})
export class RevealDirective implements OnInit, OnDestroy {
  @Input() appReveal: number | string = 0;
  private observer?: IntersectionObserver;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const delay = Number(this.appReveal) || 0;
    if (delay) node.style.setProperty('--reveal-delay', `${delay}ms`);

    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }
    this.observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          node.classList.add('is-visible');
          this.observer?.disconnect();
          // po animacji zdejmujemy klasy, żeby opóźnienie nie działało na efekty hover
          this.timer = setTimeout(() => {
            node.classList.remove('reveal', 'is-visible');
            node.style.removeProperty('--reveal-delay');
          }, delay + 900);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    clearTimeout(this.timer);
  }
}
