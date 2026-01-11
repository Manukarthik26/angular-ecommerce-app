// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { ActivatedRoute } from '@angular/router';
// import Swal from 'sweetalert2';
// import { NgForm } from '@angular/forms';


// @Component({
//   selector: 'app-payment',
//   templateUrl: './payment.component.html',
//   styleUrls: ['./payment.component.scss']
// })

// export class PaymentComponent {
//   customer = {
//     name: '',
//     email: '',
//     phone: '',
//     address: ''
//   };  
  
//   total: number = 0;
//   constructor(private router: Router, private route: ActivatedRoute) {
//     const nav = this.router.getCurrentNavigation();
//     const state = nav?.extras.state as { total: number };
//     this.total = state?.total || 0;
//   }
//   ngOnInit(): void {
//     this.route.queryParams.subscribe(params => {
//       this.total = +params['total'] || 0;  // + converts string to number
//     });
//   }
//   proceedToPayment() {
//      // Check if all fields are filled
//      const { name, email, phone, address } = this.customer;
//      if (!name || !email || !phone || !address) {
//        Swal.fire({
//          icon: 'warning',
//          title: 'Incomplete Information',
//          text: 'Please fill in all customer details before continuing!',
//          confirmButtonColor: '#3085d6'
//        });
//        return;
//      }
//     localStorage.setItem('customerDetails', JSON.stringify(this.customer));
//     // simulate payment and redirect
//     this.router.navigate(['/payment-success'], { queryParams: { total: this.total } });
//   }
// }  

import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss']
})
export class PaymentComponent implements OnInit {

  customer = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  total: number = 0;
  formSubmitted: boolean = false;

  constructor(private router: Router, private route: ActivatedRoute) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as { total: number };
    this.total = state?.total || 0;
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.total = +params['total'] || 0;
    });
  }

  // Handle the Submit button
  submitForm(form: NgForm) {
    if (form.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Please fill up the details',
        text: 'All fields are required!',
        confirmButtonColor: '#e53935'
      });
      this.formSubmitted = false;
      return;
    }

    this.formSubmitted = true;

    Swal.fire({
      icon: 'success',
      title: 'Submitted Successfully!',
      text: 'Thank you for your payment details.',
      confirmButtonColor: '#2d6a4f'
    });
  }

  // Handle the Continue button
  proceedToPayment() {
    if (!this.formSubmitted) {
      Swal.fire({
        icon: 'error',
        title: 'Customer details missing',
        text: 'Please submit the customer form before continuing.',
        confirmButtonColor: '#e53935'
      });
      return;
    }

    localStorage.setItem('customerDetails', JSON.stringify(this.customer));
    // cartitems saved hai
    const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
    localStorage.setItem('invoiceProducts', JSON.stringify(cartItems));

    this.router.navigate(['/payment-success'], {
      queryParams: { total: this.total }
    });
  }
}


