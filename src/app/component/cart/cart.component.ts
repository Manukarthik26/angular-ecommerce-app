import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/service/cart.service';
import { Router } from '@angular/router';

 

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  product:any

  public products: any = [];
  public grandTotal: number = 0;

  constructor(private cartService: CartService, private router: Router) {}


  ngOnInit(): void {
    this.cartService.getProducts().subscribe(res => {
      const productMap = new Map<number, any>();
   
      res.forEach((product: any) => {
        if (productMap.has(product.id)) {
          // product already exists, jst_increment Qnty
          const existingProduct = productMap.get(product.id);
          existingProduct.quantity += product.quantity;
          existingProduct.total = existingProduct.quantity * existingProduct.price;
        } else {
          //  new product, set it in the map
          productMap.set(product.id, { ...product });
        }
      });
   
      // Convert map values back to array
      this.products = Array.from(productMap.values());
   
      this.calculateGrandTotal();
    });
   
  }
 
  


  increaseQuantity(item: any) {
    item.quantity = (item.quantity ?? 0) + 1;
    this.calculateGrandTotal();
  }


  decreaseQuantity(item: any) {
    if (item.quantity && item.quantity > 0) {
      item.quantity--;
    }
    this.calculateGrandTotal();
  }

  removeItem(item: any) {
    this.cartService.removeCartItem(item);
    this.products = this.products.filter((product: any) => product !== item);
    this.calculateGrandTotal();
  }

  emptycart() {
    this.cartService.removeAllCart();
    this.products = [];
    this.grandTotal = 0;
  }

  calculateGrandTotal() {
    this.grandTotal = this.products.reduce((total: number, item: { quantity: number; price: number; }) => total + (item.quantity * item.price), 0);
  }
  checkout() {
    // Save current cart items to localStorage
    localStorage.setItem('cartItems', JSON.stringify(this.products));
  
    // Mock customer object - replace this with real customer data if available
    const customer = {
      name: 'Mr.B.M.Karthik',
      email: 'Karthikeyabonthu26@gmail.com',
      address: '6-3-25/11, SamathaNagar,Amalapuram',
      phone: '9553372637'
    };
  
    localStorage.setItem('customerDetails', JSON.stringify(customer));
  
    // Navigate to the payment page with total amount
    this.router.navigate(['/payment'], {
      queryParams: { total: this.grandTotal }
    });
  }
  
  
}
