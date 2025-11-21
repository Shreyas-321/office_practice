// right-box.directive.ts
import { Directive, ElementRef, Renderer2, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appRightBox]',
  standalone: false
})
export class RightBoxDirective implements OnInit {
  @Input() width = '100px';
  @Input() fontSize = '0.9rem';

  constructor(private el: ElementRef, private r: Renderer2) {}

  ngOnInit() {
    const node = this.el.nativeElement;
    // this.r.setStyle(node, 'minWidth', this.width);
    // this.r.setStyle(node, 'maxWidth', this.width);
    this.r.setStyle(node, 'width', this.width); 
    
    this.r.setStyle(node, 'display', 'flex');
    this.r.setStyle(node, 'alignItems', 'center');
    this.r.setStyle(node, 'justifyContent', 'center');
    this.r.setStyle(node, 'padding', '0.2rem 0.35rem');
    this.r.setStyle(node, 'background', '#f3f5f6');              // thin light gray
    this.r.setStyle(node, 'borderLeft', '1px solid rgba(0,0,0,0.06)');
    this.r.setStyle(node, 'borderRadius', '0 .25rem .25rem 0');
    this.r.setStyle(node, 'fontSize', this.fontSize);
    this.r.setStyle(node, 'color', '#6c757d');
  }
}
