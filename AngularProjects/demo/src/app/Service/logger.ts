import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'any',
})
export class Logger {
  count = 0;
  log(){
    this.count++;
    //console.log(`Logger called ${this.count} times`);
    return this.count;
  }
}
