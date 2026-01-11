import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from 'src/app/service/cart.service';
import { AuthService } from 'src/app/service/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { LoginDialogComponent } from 'src/app/login-dialog/login-dialog.component';
import Swal from 'sweetalert2';

declare var bootstrap: any; // Bootstrap for modal

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  public totalItem: number = 0;
  public searchTerm: string = '';
  public username: string = '';
  public password: string = '';
  public isLoggedIn: boolean = false; // Track user login state
  private pendingItem: any = null;    // Store item temporarily if login is required

  constructor(private cartService: CartService, private authService: AuthService, private router: Router, private dialog: MatDialog) {}

  ngOnInit(): void {
    //  Subscribe to login state changes
    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });

    // Get total items in cart
    this.cartService.getProducts().subscribe(res => {
      this.totalItem = res.length;
    });
  }

  //  Search
  search(event: any) {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.cartService.search.next(this.searchTerm);
  }
  openLoginDialog() {
    this.dialog.open(LoginDialogComponent, {
      width: '800px',
      panelClass: 'custom-dialog-container' // optional for custom styling
    });
  }

  //  Openloginm
  openLoginModal() {
    const modalElement = document.getElementById('loginModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
    
  }

  // Login_Handler
  loginUser() {
    if (this.authService.login(this.username, this.password)) {
      alert('Login Successful!');

      //  Close the modal after login
      const modalElement = document.getElementById('loginModal');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      if (modalInstance) {
        modalInstance.hide();
      }

      // Add pending item after login
      if (this.pendingItem) {
        this.addtocart(this.pendingItem);
        this.pendingItem = null;
      }
    } else {
      alert('Invalid username or password');
    }
  }

  //  Add to Cart with Login Check
  addtocart(item: any) {
    if (!this.isLoggedIn) {
      this.pendingItem = item;
      this.openLoginModal();
      return;
    }

    this.cartService.addtoCart(item);
    alert(`${item.title} added to cart!`);
  }

  //  sweet_Logout

logout() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Do you want to log out?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes,log me out🏃🚪',
    cancelButtonText: 'Cancel'
  }).then((result) => {
    if (result.isConfirmed) {
      this.authService.logout();

      Swal.fire({
        icon: 'success',
        title: 'Logged Out!',
        text: 'You have been successfully logged out.',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        this.router.navigate(['/login']);
      });
    }
  });
}
}
