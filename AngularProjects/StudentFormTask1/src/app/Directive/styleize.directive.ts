// styleize.directive.ts
import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appStyleize]',
  standalone: false
})
export class StyleizeDirective {
  constructor(private el: ElementRef, private r: Renderer2) {
    const node = this.el.nativeElement;
    if (node.tagName && node.tagName.toLowerCase() === 'label') {
      this.r.setStyle(node, 'fontSize', '0.85rem');
      this.r.setStyle(node, 'color', '#5a5a5a');
      this.r.setStyle(node, 'fontWeight', '500');
      this.r.setStyle(node, 'marginBottom', '0.25rem');
    }
  }

  @HostListener('focusin')
  onFocus() {
    this.r.setStyle(this.el.nativeElement, 'boxShadow', '0 0 0 0.12rem rgba(0,123,255,0.08)');
  }

  @HostListener('focusout')
  onBlur() {
    this.r.removeStyle(this.el.nativeElement, 'boxShadow');
  }
}
