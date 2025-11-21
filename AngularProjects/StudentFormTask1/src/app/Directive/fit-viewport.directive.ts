// fit-viewport.directive.ts
import { Directive, ElementRef, Renderer2, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appFitViewport]',
    standalone: false
})
export class FitViewportDirective implements OnInit, OnDestroy {
  constructor(private el: ElementRef, private r: Renderer2) {}

  ngOnInit() {
    this.r.setStyle(this.el.nativeElement, 'height', '200vh');
    this.r.setStyle(this.el.nativeElement, 'overflow', 'hidden');
    // prevent body scroll while component is active
    this.r.setStyle(document.body, 'overflow', 'hidden');
  }

  ngOnDestroy() {
    // restore body scroll (safety)
    this.r.removeStyle(document.body, 'overflow');
  }
}
