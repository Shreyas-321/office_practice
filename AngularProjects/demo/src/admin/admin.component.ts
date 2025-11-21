import { Component } from "@angular/core";
import { Logger } from "../app/Service/logger";

@Component({
  selector: 'app-admin',
  template: `<button (click)="click()">Admin</button>`,
  //styleUrls: ['./admin.component.css'],
  standalone: false
})
export class AdminComponent {
  constructor(private logger: Logger) {}

  click(){
    let a:number=this.logger.log();
    console.log("child instance "+a);
  }
}