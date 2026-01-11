import { Component, OnInit } from '@angular/core';
import { jsPDF } from 'jspdf';

@Component({
  selector: 'app-invoice',
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.scss']
})
export class InvoiceComponent implements OnInit {
  
  cartItems: any[] = [];
  customer: any = {};
  products: any[] = [];
  total: number = 0;

  ngOnInit(): void {
    this.customer = JSON.parse(localStorage.getItem('customerDetails') || '{}');
    this.products = JSON.parse(localStorage.getItem('invoiceProducts') || '[]');
    const storedItems = localStorage.getItem('cartItems');
    if (storedItems) {
      this.cartItems = JSON.parse(storedItems);
    }

    const storedCustomer = localStorage.getItem('customerDetails');
    if (storedCustomer) {
      this.customer = JSON.parse(storedCustomer);
    }

    this.total = this.cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0);
    
  }

  downloadInvoice() {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('INVOICE', 80, 10);

    doc.setFontSize(12);
    doc.text(`Customer: ${this.customer.name}`, 10, 20);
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
