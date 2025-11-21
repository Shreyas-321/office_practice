import { Component,Input, Output, EventEmitter } from '@angular/core';
import { Logger } from './Service/logger';

@Component({
  selector: 'app-root',
  template: `<button (click)="count()">Rootclick</button>
  <a routerLink="/admin">Admin</a>
  <router-outlet></router-outlet>`,
  standalone: false,
  styleUrl: './app.css'
})
export class App {


  messageFromChild = '';
  handleChildEvent(message: string) {
    this.messageFromChild = message;
  }

constructor(private logger: Logger) {
  // this.logger.log();
}
count(){
  let a:number=this.logger.log();
  console.log("parent instance "+a);
}
  
  // count = 0;
  // showChild = true;
}