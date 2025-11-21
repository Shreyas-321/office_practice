import { Directive, ElementRef, Renderer2, HostListener, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: 'input[appHighlit], select[appHighlit]', // ADDED FOR SELECT
  standalone: false
})
export class Highlit implements OnInit, OnDestroy {

  @Input() clearOnFocus = false;
  @Input() showWhenEmpty = false;
  private wrapper!: HTMLElement;
  private button!: HTMLButtonElement;
  private unlistenFns: Array<() => void> = [];
  private isSelect = false; // ADDED FOR SELECT

  // note: relaxed typing so select works too
  constructor(private el: ElementRef<any>, private renderer: Renderer2) { } // ADDED FOR SELECT (typing relaxed)

  ngOnInit(): void {
    const Input = this.el.nativeElement;
    this.isSelect = Input && Input.tagName && Input.tagName.toLowerCase() === 'select'; // ADDED FOR SELECT

    //Create a wrapper to position the clear button, inside input area
    this.wrapper = this.renderer.createElement('span');
    this.renderer.setStyle(this.wrapper, 'position', 'relative');
    this.renderer.setStyle(this.wrapper, 'display', 'inline-block');
    this.renderer.setStyle(this.wrapper, 'width', getComputedStyle(Input).width || '100%');

    //Insert wrapper before the input element , then move the input inside the wrapper
    const parent = Input.parentNode as HTMLElement
    this.renderer.insertBefore(parent, this.wrapper, Input);
    this.renderer.removeChild(parent, Input);
    this.renderer.appendChild(this.wrapper, Input);

    //add right padding to input to accomodate clear button
    const existingPR = parseInt(getComputedStyle(Input).paddingRight || '0', 10);
    this.renderer.setStyle(Input, 'paddingRight', `${existingPR + 24}px`);

    //Create clear button
    this.button = this.renderer.createElement('button');
    this.renderer.setAttribute(this.button, 'type', 'button');
    this.renderer.setAttribute(this.button, 'aria-label', this.isSelect ? 'Clear selection' : 'Clear input'); // ADDED FOR SELECT
    this.renderer.setProperty(this.button, 'innerText', '×');


    //minimal, inline styles for the button
    this.renderer.setStyle(this.button, 'position', 'absolute');
    this.renderer.setStyle(this.button, 'right', '4px');
    this.renderer.setStyle(this.button, 'top', '50%');
    this.renderer.setStyle(this.button, 'transform', 'translateY(-50%)');
    this.renderer.setStyle(this.button, 'width', '20px');
    this.renderer.setStyle(this.button, 'height', '20px');
    this.renderer.setStyle(this.button, 'padding', '0');
    this.renderer.setStyle(this.button, 'border', 'none');
    this.renderer.setStyle(this.button, 'background', 'transparent');
    this.renderer.setStyle(this.button, 'cursor', 'pointer');
    this.renderer.setStyle(this.button, 'fontSize', '16px');
    this.renderer.setStyle(this.button, 'lineHeight', '20px');
    this.renderer.setStyle(this.button, 'display', 'none'); //hidden by default 
   
    //start hidden unless showWhenEmpty is true or input has value
    this.renderer.appendChild(this.wrapper, this.button);
    this.toggleButtonVisibility();

    //Event listeners
    if (this.isSelect) { // ADDED FOR SELECT
      // select: listen to change/blur, clear on button click
      this.unlistenFns.push(
        this.renderer.listen(Input, 'change', () => this.toggleButtonVisibility()),
        this.renderer.listen(Input, 'blur', () => this.toggleButtonVisibility(true)),
        this.renderer.listen(this.button, 'click', () => this.clearValue())
      );
    } else {
      // original listeners for inputs
      this.unlistenFns.push(
        this.renderer.listen(Input, 'input', () => this.toggleButtonVisibility()),
        this.renderer.listen(Input, 'change', () => this.toggleButtonVisibility()),
        this.renderer.listen(Input, 'blur', () => this.toggleButtonVisibility(true)),
        this.renderer.listen(this.button, 'click', () => this.clearValue())
      );
    }
  }

  @HostListener('focus')
  onFocus(): void {
    if (this.clearOnFocus) this.clearValue();
    this.toggleButtonVisibility();
  }

  private clearValue(): void {
    const hostEl = this.el.nativeElement;
    if (hostEl.disabled || hostEl.readOnly) return;

    if (this.isSelect) { // ADDED FOR SELECT
      const sel = hostEl as HTMLSelectElement;
      // if there's an empty option (value === ''), choose it; otherwise reset to first option
      const hasEmptyOption = Array.from(sel.options).some(opt => opt.value === '');
      if (hasEmptyOption) {
        sel.value = '';
      } else {
        sel.selectedIndex = 0;
      }
      // inform Angular forms
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      hostEl.value = '';
      // inform Angular forms
      hostEl.dispatchEvent(new Event('input', { bubbles: true }));
    }

    this.toggleButtonVisibility();
    hostEl.focus();
  }

  private toggleButtonVisibility(hideWhenEmptyOnBlur = false): void {
    const hostEl = this.el.nativeElement;
    let hasValue: boolean;

    if (this.isSelect) { // ADDED FOR SELECT
      const sel = hostEl as HTMLSelectElement;
      hasValue = !!sel.value && sel.value !== '';
    } else {
      hasValue = !!hostEl.value?.length;
    }

    const shouldShow =
      hostEl === document.activeElement
        ? (this.showWhenEmpty || hasValue)
        : (hideWhenEmptyOnBlur ? hasValue : (this.showWhenEmpty || hasValue));

    this.renderer.setStyle(this.button, 'display', shouldShow ? 'block' : 'none');
  }

  ngOnDestroy(): void {
    this.unlistenFns.forEach(u => u());
    console.log('Highlit Directive destroyed');
  }
  
}
