import {  Component,  Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-parent',
  standalone: false,
  templateUrl: './parent.html',
  styleUrls: ['./parent.css'],
})
export class Parent implements OnInit {
  formatedValue = '';
  @Input() parentvalue = 0;

  constructor() {
    this.formatedValue = `Parent Value is: ${this.parentvalue}`;
  }

  ngOnInit() {
    this.formatedValue = `Parent Value is: ${this.parentvalue}`;
  }
  
}
