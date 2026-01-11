// import { Component, OnInit } from '@angular/core';
// import { ApiService } from 'src/app/service/api.service';
// import { CartService } from 'src/app/service/cart.service';

// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-products',
//   templateUrl: './products.component.html',
//   styleUrls: ['./products.component.scss']
// })
// export class ProductsComponent implements OnInit {
//   router: any;



//   increaseQuantity(item: any) {
//     if (!item.quantity) {
//         item.quantity = 1;
//     }
//     item.quantity++;
// }

// decreaseQuantity(item: any) {
//     if (item.quantity && item.quantity > 1) {
//         item.quantity--;
//     }
// }

//   public productList : any ;
//   searchkey:string="";
//   public filterCategory: any;
//   constructor(private api : ApiService , private cartService : CartService){}

//   ngOnInit(): void {
//     this.api.getProduct()
//     .subscribe(res=>{
//       this.productList = res;
//       this.filterCategory = res;
//       this.productList.forEach((a:any) => {
//         if(a.category ==="women's clothing" || a.category ==="men's clothing"){
//           a.category = "fashion"
//         }
//         Object.assign(a,{quantity:1,total:a.price});
//       });
//       console.log(this.productList)
//     });

//     this.cartService.search.subscribe((val: any)=>{
//       this.searchkey = val;
//     })
//   }

//   addtocart(item: any){
//     this.cartService.addtoCart(item);
//   }
//   filter(category:string){
//     this.filterCategory = this.productList
//     .filter((a:any)=>{
//       if(a.category == category || category==''){
//         return a;
//       }
//     })
//   }

//   goToContact() {
//     this.router.navigate(['/shopping']);
//   }
  
// }


// import { Component, OnInit } from '@angular/core';
// import { ApiService } from 'src/app/service/api.service';
// import { CartService } from 'src/app/service/cart.service';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-products',
//   templateUrl: './products.component.html',
//   styleUrls: ['./products.component.scss']
// })
// export class ProductsComponent implements OnInit {
  
//   public productList: any;
//   searchkey: string = "";
//   public filterCategory: any;
//   isLoggedIn: boolean = false; // Check if user is logged in

//   constructor(private api: ApiService, private cartService: CartService, private router: Router ) {}

//   ngOnInit(): void {
//     this.api.getProduct().subscribe(res => {
//       this.productList = res;
//       this.filterCategory = res;
//       this.productList.forEach((a: any) => {
//         if (a.category === "women's clothing" || a.category === "men's clothing") {
//           a.category = "fashion";
//         }
//         Object.assign(a, { quantity: 1, total: a.price });
//       });
//       console.log(this.productList);
//     });

//     this.cartService.search.subscribe((val: any) => {
//       this.searchkey = val;
//     });

//     // Check if user is logged in
//     this.isLoggedIn = !!localStorage.getItem('userToken'); // Change this based on your actual auth method
//   }

//   // addtocart(item: any) {
//   //   if (!this.isLoggedIn) {
//   //     alert("Please log in to add items to the cart!");
//   //     this.router.navigate(['/login']);  Redirect to login page
//   //   } else {
//   //     this.cartService.addtoCart(item);
//   //   }
//   // }
//   addtocart(item: any) {
//     if (!localStorage.getItem('userToken')) {
//       alert("Please log in first!");
//       this.router.navigate(['/login']); // Redirect to login page
//     } else {
//       this.cartService.addtoCart(item);
//       alert("Item added to cart successfully!");
//     }
//   }
  

//   filter(category: string) {
//     this.filterCategory = this.productList.filter((a: any) => {
//       if (a.category == category || category == '') {
//         return a;
//       }
//     });
//   }
//    // ✅ Fix: Define the missing functions
//    increaseQuantity(item: any) {
//     if (!item.quantity) {
//       item.quantity = 1;
//     }
//     item.quantity++;
//   }

//   decreaseQuantity(item: any) {
//     if (item.quantity && item.quantity > 1) {
//       item.quantity--;
//     }
//   }
// }


// import { Component, OnInit } from '@angular/core';
// import { ApiService } from 'src/app/service/api.service';
// import { CartService } from 'src/app/service/cart.service';
// import { AuthService } from 'src/app/service/auth.service';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-products',
//   templateUrl: './products.component.html',
//   styleUrls: ['./products.component.scss']
// })
// export class ProductsComponent implements OnInit {
//   public productList: any[] = [];
//   public filterCategory: any[] = [];
//   public searchkey: string = "";
//   public isLoggedIn: boolean = false;

//   constructor(
//     private api: ApiService,
//     private cartService: CartService,
//     private authService: AuthService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     // ✅ Subscribe to login state
//     this.authService.isLoggedIn$.subscribe(status => {
//       this.isLoggedIn = status;
//     });

//     // ✅ Fetch product list
//     this.api.getProduct().subscribe(res => {
//       this.productList = res;
//       this.filterCategory = res;
//       this.productList.forEach((a: any) => {
//         if (a.category === "women's clothing" || a.category === "men's clothing") {
//           a.category = "fashion";
//         }
//         Object.assign(a, { quantity: 1, total: a.price });
//       });
//     });

//     // ✅ Subscribe to search input
//     this.cartService.search.subscribe((val: any) => {
//       this.searchkey = val;
//     });
//   }

//   // ✅ Add to Cart with Login Check
//   addtocart(item: any) {
//     if (!this.isLoggedIn) {
//       alert("Please log in first!");
//       this.router.navigate(['/login']);
//       return;
//     }
    
//     this.cartService.addtoCart(item);
//     alert("Item added to cart successfully!");
//   }

//   // ✅ Filter by Category
//   filter(category: string) {
//     this.filterCategory = this.productList.filter((a: any) =>
//       category === '' || a.category === category
//     );
//   }

//   // ✅ Increase Quantity
//   increaseQuantity(item: any) {
//     item.quantity = (item.quantity || 1) + 1;
//   }

//   // ✅ Decrease Quantity
//   decreaseQuantity(item: any) {
//     if (item.quantity && item.quantity > 1) {
//       item.quantity--;
//     }
//   }
// }






import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/service/api.service';
import { CartService } from 'src/app/service/cart.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {

  public productList: any;
  searchkey: string = "";
  public filterCategory: any;
  isLoggedIn: boolean = false;
  username: string = '';

  constructor(
    private api: ApiService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.api.getProduct().subscribe(res => {
      this.productList = res;
      console.log(res)
      this.filterCategory = res;
      this.productList.forEach((a: any) => {
        if (a.category === "women's clothing" || a.category === "men's clothing") {
          a.category = "fashion";
        }
        Object.assign(a, { quantity: 1, total: a.price });
      });
      console.log(this.productList);
    });

    this.cartService.search.subscribe((val: any) => {
      this.searchkey = val;
    });

    // ✅ Check if user is logged in
    this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    this.username = localStorage.getItem('username') || '';
  }

  // addtocart(item: any) {
  //   if (!this.isLoggedIn) {
  //     alert("Please log in first!");
  //     this.router.navigate(['/login']);
  //   } else {
  //     this.cartService.addtoCart(item);
  //     alert("Item added to cart successfully!");
  //   }
  // }


  addtocart(item: any) {
    this.cartService.addtoCart(item);
 
    Swal.fire({
      icon: 'success',
      title: 'Added to Cart!',
      text: `${item.title} has been added to your cart.`,
      showConfirmButton: false,
      timer: 1500
    });
  }

  filter(category: string) {
    this.filterCategory = this.productList.filter((a: any) => {
      if (a.category == category || category == '') {
        return a;
      }
    });
  }

  increaseQuantity(item: any) {
    if (!item.quantity) {
      item.quantity = 1;
    }
    item.quantity++;
  }

  decreaseQuantity(item: any) {
    if (item.quantity && item.quantity > 1) {
      item.quantity--;
    }
  }
}

