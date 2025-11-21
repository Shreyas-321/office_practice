import { Injectable } from '@angular/core';
import { OrderModel } from '../Models/orderModel';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginModel } from '../Models/loginModel';
@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) { }
  url: string = " http://localhost:5226/api/Order";
  loginUrl : string = 'http://localhost:5226/api/Login'; 

  public addOrder(order: OrderModel): Observable<OrderModel> {
    console.log('Adding order', order);
    return this.http.post<OrderModel>(this.url, order);
  }

  public getOrders(): Observable<OrderModel[]> {
    console.log('Fetching orders');
    return this.http.get<OrderModel[]>(this.url);
  }


  public deleteOrder(orderNumber: number): Observable<any> {
    return this.http.delete(`${this.url}/${orderNumber}`);
  }


  updateOrder(order: OrderModel): Observable<OrderModel> {
    return this.http.put<OrderModel>(`${this.url}/${order.orderNumber}`, order);
  }

  getOrderByNumber(orderNumber: number): Observable<OrderModel | undefined> {
    return this.http.get<OrderModel | undefined>(`${this.url}/${orderNumber}`);
  }

  
public login(login:LoginModel): Observable<{ token: string }> {
  console.log('Logging in with', login);
  return this.http.post<{ token: string }>(this.loginUrl, login);
}
}