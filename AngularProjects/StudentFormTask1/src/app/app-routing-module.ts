import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentList } from './Components/student-list/student-list';
import { StudentForm } from './Components/student-form/student-form';
import { OrderDisplay } from './Components/order-display/order-display';
import { Order } from './Components/order/order';
import { Login } from './Components/login/login';

const routes: Routes = [
  {path:'', redirectTo:'login', pathMatch:'full'},
  {path:'student/list', component: StudentList},
  {path:'orders/form', component: Order},
  {path:'edit/:orderNumber', component: Order},
  {path:'student/form', component: StudentForm},
  {path:'student/form/:usn', component: StudentForm},
  {path:'orders/list', component: OrderDisplay},
  {path:'login', component: Login}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
