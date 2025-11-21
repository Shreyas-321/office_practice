import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { OrderService } from '../../Service/order-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-display',
  templateUrl: './order-display.html',
  styleUrls: ['./order-display.css'],
  standalone: false
})
export class OrderDisplay implements OnInit {

  filtered: any[] = [];
  orders: any[] = [];
  filterForm!: FormGroup;

  constructor(private fb: FormBuilder, private orderService: OrderService, private router: Router) { }

  ngOnInit() {

    this.loadOrders();


    this.filterForm = this.fb.group({
      orderNum: [''],
      operation: [''],
      attentionName: [''],
      orderdate: [''],
      ordertype: [''],
      addressLine1: [''],
      state: ['']
    });


    this.filterForm.valueChanges.subscribe(() => {
      this.filtered = this.filteredOrders();
    });
  }

  loadOrders() {
    this.orderService.getOrders().subscribe(data => {
      this.orders = data;
      console.log('Orders loaded:', data);
    });
  }



  filteredOrders() {
  const { orderNum, operation, attentionName, orderdate, ordertype, addressLine1, state } = this.filterForm.value;

  return this.orders.filter(order => {
    return (
      (!orderNum || order.orderNumber?.toString().includes(orderNum)) &&
      (!operation || order.operation?.toLowerCase().includes(operation.toLowerCase())) &&
      (!attentionName || order.attention?.toLowerCase().includes(attentionName.toLowerCase())) &&
      (!orderdate || (order.orderDate && order.orderDate.toString().includes(orderdate))) && // date left as is
      (!ordertype || order.orderType?.toString().toLowerCase().includes(ordertype.toLowerCase())) &&
      (!addressLine1 || order.riskLocation?.addressLine1?.toLowerCase().includes(addressLine1.toLowerCase())) &&
      (!state || order.riskLocation?.state?.toLowerCase().includes(state.toLowerCase()))
    );
  });
}
  editOrder(order: any) {
    this.router.navigate(['/edit', order.orderNumber]);
  }
  deleteOrder(order: any) {
    this.orderService.deleteOrder(order.orderNumber).subscribe({
      next: () => {
        console.log('Delete successful');

        this.loadOrders();
      },
      error: (err) => {
        console.error('Delete error:', err);
       
      }
    });
  }
}