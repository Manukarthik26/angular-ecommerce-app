import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.scss']
})
export class PaymentSuccessComponent implements OnInit {
  total: number = 0;
  cartItems: any[] = [];
  customer: any = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.total = +params['total'] || 0;
    });

    const storedItems = localStorage.getItem('cartItems');
    if (storedItems) {
      this.cartItems = JSON.parse(storedItems);
    }

    const storedCustomer = localStorage.getItem('customerDetails');
    if (storedCustomer) {
      this.customer = JSON.parse(storedCustomer);
    }
  }

  downloadInvoice() {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('INVOICE', 85, 10);

    doc.setFontSize(12);
    doc.text(`Name: ${this.customer.name}`, 10, 20);
    doc.text(`Email: ${this.customer.email}`, 10, 30);
    doc.text(`Phone: ${this.customer.phone}`, 10, 40);
    doc.text(`Address: ${this.customer.address}`, 10, 50);

    let y = 70;
    this.cartItems.forEach((item, index) => {
      doc.text(`${index + 1}. ${item.name} x${item.quantity} - ₹${item.price}`, 10, y);
      y += 10;
    });

    doc.text(`Total Amount: ₹${this.total}`, 10, y + 10);

    doc.save('invoice.pdf');
  }
}

