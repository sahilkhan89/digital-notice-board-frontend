import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appScrollAnimation]'
})
export class ScrollAnimationDirective {
  @Input() animationClass: string = 'fade-in'; // Add a default animation class
  constructor(private el: ElementRef) { }
  @HostListener('window:scroll', [])
  onScroll(): void {
    const scrollPosition = window.scrollY + window.innerHeight;
    const elementPosition = this.el.nativeElement.offsetTop;

    if (elementPosition < scrollPosition) {
      this.el.nativeElement.classList.add(this.animationClass);
    }
    else{
      this.el.nativeElement.classList.remove(this.animationClass);
    }
  }

}