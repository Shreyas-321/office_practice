import { Component, Output, EventEmitter, output, AfterContentChecked, AfterContentInit, AfterViewInit, OnDestroy, AfterViewChecked,
     OnChanges, DoCheck, OnInit, SimpleChanges, Input } from "@angular/core";
@Component({
    selector: 'app-child',
    standalone: false,
    template: `<button (click)="notifyParent()">Notify Parent</button>`,
    
})
export class Child implements OnInit, AfterContentInit, DoCheck, OnChanges, AfterContentChecked, 
AfterContentInit,AfterViewInit, AfterViewChecked, OnDestroy {

//custom event to notify parent
    @Output() childEvent = new EventEmitter<string>();
    notifyParent() {
        this.childEvent.emit("Child has notified the parent");
    }

    //lifecycle hooks with console logs

     @Input() count: number = 0;

  ngOnChanges(changes: SimpleChanges) {
    console.log("ngOnChanges: @Input value changed to", this.count);
  }

  ngOnInit() {
    console.log("ngOnInit: Component created");
  }

  ngDoCheck() {
    console.log("ngDoCheck: Angular is checking for changes");
  }

  ngAfterContentInit() {
    console.log("ngAfterContentInit: Content projected");
  }

  ngAfterContentChecked() {
    console.log("ngAfterContentChecked: Content checked");
  }

  ngAfterViewInit() {
    console.log("ngAfterViewInit: View (HTML) loaded");
  }

  ngAfterViewChecked() {
    console.log("ngAfterViewChecked: View checked");
  }

  ngOnDestroy() {
    console.log("ngOnDestroy: Component destroyed");
  }
}