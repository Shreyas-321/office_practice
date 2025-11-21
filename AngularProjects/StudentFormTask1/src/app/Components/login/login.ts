import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrderService } from '../../Service/order-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private orderService: OrderService, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
   
  }

  Login(){
    if (this.loginForm.valid) {
     this.orderService.login(this.loginForm.value).subscribe(response => {
      localStorage.setItem('jwt-token', response.token);
      console.log('Login successful, token stored.');
      this.router.navigate(['/orders/list']);
     });
    }
  }
  

}
