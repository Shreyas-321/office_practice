import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { StudentList } from './Components/student-list/student-list';
import { StudentForm } from './Components/student-form/student-form';
import { ReactiveFormsModule } from '@angular/forms';
import { Home } from './Components/home/home';
import { CommonModule } from '@angular/common';
import { StudentService } from './Service/student';
import { Highlit } from './Directive/highlit';
import { Order } from './Components/order/order';
import { FitViewportDirective } from './Directive/fit-viewport.directive';
import { StyleizeDirective } from './Directive/styleize.directive';
import { RightBoxDirective } from './Directive/right-box.directive';
import { OrderDisplay } from './Components/order-display/order-display';
import { HttpClientModule } from '@angular/common/http';
import { Login } from './Components/login/login';

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { userinterceptor } from './Interceptor/userinterceptor';


@NgModule({
  declarations: [
    App,
    StudentList,
    StudentForm,
    Home,
    Highlit,
    Order,
    FitViewportDirective,
    StyleizeDirective,
    RightBoxDirective,
    OrderDisplay,
    Login
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    CommonModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(), 
    {
      provide: HTTP_INTERCEPTORS,
      useClass: userinterceptor,
      multi: true
    }
  ],
  bootstrap: [App]
})
export class AppModule { }
