import { Component, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router,ActivatedRoute  } from '@angular/router';
import { OrderService } from '../../Service/order-service';


@Component({
  selector: 'app-order',
  standalone: false,
  templateUrl: './order.html',
  styleUrls: ['./order.css'],
})
export class Order implements OnInit {
  orderForm!: FormGroup;
  rightValue: any = '';
  order: any = null;
  orderTypes = [
    { value: '01', label: 'Purchase/Resale' },
    { value: '02', label: 'Other' },
    { value: '03', label: 'Refinance' },
    { value: '04', label: 'Equity Line' },
    { value: '05', label: 'Construction' }
  ];
  states = [
    {  label: 'banglore' },
    { label: 'maluru' },
    { label: 'chennai' },
    { value: 'FL', label: 'hyderabad' },
    { value: 'WA', label: 'pune' }
  ];
  propertyTypes = [
    { value: '01', label: ' Family Residential' },
    { value: '02', label: ' Commercial' },
    { value: '03', label: ' Condo' },
    { value: '04', label: ' Co-op' },
    { value: '05', label: ' Vacant Land' }
  ];
  
openSelect(selectEl: HTMLSelectElement | ElementRef) {

  const select: HTMLSelectElement = (selectEl as any).nativeElement ?? selectEl as HTMLSelectElement;
  setTimeout(() => {
    const ev = new MouseEvent('mousedown', { bubbles: true, cancelable: true, view: window });
    select.dispatchEvent(ev);
  }, 0);
}
  constructor(private fb: FormBuilder, private router: Router, private orderService: OrderService, private route: ActivatedRoute) {}
 openDatePicker(input: HTMLInputElement | null) {
  if (!input) { return; }
  const anyInput = input as any;
  if (typeof anyInput.showPicker === 'function') {
    try {
      anyInput.showPicker();
      return;
    } catch (err) {
      console.warn('showPicker error', err);
    }
  }
  input.focus();
  try {
    const ev = new MouseEvent('mousedown', { bubbles: true, cancelable: true, view: window });
    input.dispatchEvent(ev);
  } catch (err) {
  }
}
  ngOnInit() {
    

    const orderNumber = this.route.snapshot.paramMap.get('orderNumber');
if (orderNumber) {
  this.orderService.getOrderByNumber(Number(orderNumber)).subscribe(order => {
    if (order) {
      this.orderForm.patchValue(order);
      console.log('Order data loaded:', order);
    }
  });
}



    this.orderForm = this.fb.group({
      orderNumber: ['', [Validators.maxLength(15), Validators.required]],
      operation: ['', Validators.required],
      orderDate: ['', Validators.required],
      billToContact: ['', Validators.required],
      attention: ['', Validators.required],
      businessSource: ['', Validators.required],
      orderType: ['', Validators.required],
      approvedAttorney: [true],
      amount: [0, Validators.required],
      re1: ['', Validators.required],
      re2: ['', Validators.required],
      riskLocation: this.fb.group({
        state: ['', Validators.required],
        addressLine1: ['', Validators.required],
        addressLine2: [''],
        addressLine3: [''],
        city: ['', Validators.required],
        zip: ['', Validators.required],
        countyCode: ['', Validators.required],
        cityCode: ['', Validators.required],
        parcel: ['', Validators.required],
        propertyType: ['', Validators.required],
        briefLegal: ['']
      })
    });
    // if (order) {
    //   this.orderForm.patchValue(order);
    // }

    this.orderForm.get('riskLocation.state')?.valueChanges.subscribe(() => {
      this.orderForm.get('riskLocation.countyCode')?.reset('');
      this.orderForm.get('riskLocation.cityCode')?.reset('');
    });
  }

  get orderNumberLength() {
    return (this.orderForm.get('orderNumber')?.value || '').toString().length;
  }

  get briefLen() {
    const v = this.orderForm.get('riskLocation.briefLegal')?.value;
    return v ? v.length : 0;
  }

  onSave() {
  if (this.orderForm.invalid) {
    this.orderForm.markAllAsTouched();
    return;
  }

  const orderNumber = this.route.snapshot.paramMap.get('orderNumber');

 if (this.orderForm.valid) {
  if (orderNumber) {
    this.orderService.updateOrder(this.orderForm.value).subscribe({
      next: (result) => {
        console.log('Update successful:', result);
        this.router.navigate(['/orders/list']);
      },
      error: (err) => console.error('Update failed', err)
    });
  } else {
    this.orderService.addOrder(this.orderForm.value).subscribe({
      next: (result) => {
        console.log('Add successful:', result);
        this.router.navigate(['/orders/list']);
      },
      error: (err) => console.error('Add failed', err)
    });
  }
}
}
  onCancel() {
    this.orderForm.reset();
  }
  formatAmount() {
  let value = this.orderForm.get('amount')?.value;

  if (value === null || value === '' || isNaN(value)) {
    this.orderForm.get('amount')?.setValue('0.00');
    return;
  }
  let num = parseFloat(value);
  let formatted = num.toFixed(2);

  this.orderForm.get('amount')?.setValue(formatted, { emitEvent: false });
}
onSearchOperation() {
  const value = this.orderForm.get('operation')?.value;
  console.log('Searching for:', value);
}

}