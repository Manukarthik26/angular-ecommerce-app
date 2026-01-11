// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })
// export class LoginComponent {

// }


// import { Component } from '@angular/core';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })
// export class LoginComponent {
//   username: string = '';
//   password: string = '';

//   constructor(private router: Router) {}

//   login() {
//     // Example check: Replace with real auth later
//     if (this.username === 'admin' && this.password === '1234') {
//       localStorage.setItem('isLoggedIn', 'true');
//       localStorage.setItem('username', this.username);
//       alert('Login successful!');
//       this.router.navigate(['/products']);
//     } else {
//       alert('Invalid username or password');
//     }
//   }
// }



// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthService } from 'src/app/service/auth.service';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })
// export class LoginComponent {
//   username: string = '';
//   password: string = '';
//   isLoggedIn: boolean = false;

// constructor(private authService: AuthService, private router: Router) {}
//   ngOnInit() {
//     // Check if user is already logged in
//     const storedUser = localStorage.getItem('isLoggedIn');
//     if (storedUser === 'true') {
//       this.isLoggedIn = true;
//       this.username = localStorage.getItem('username') || ''; 
//     }
//   }

//   login() {
//     if (this.username === 'admin' && this.password === '1234') {
//       if (this.authService.login(this.username, this.password)) {
//       localStorage.setItem('isLoggedIn', 'true');
//       localStorage.setItem('username', this.username);
//       alert('Login successful!');
//       this.isLoggedIn = true;
//       this.router.navigate(['/products']);  // Redirect after login
//     } else {
//       alert('Invalid username or password');
//     }
//   }

//   logout() {
//     localStorage.removeItem('isLoggedIn');
//     localStorage.removeItem('username');
//     alert('Logged out successfully!');
//     this.isLoggedIn = false;
//     this.router.navigate(['/login']);
//   }
// }
// }



// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthService } from 'src/app/service/auth.service';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })
// export class LoginComponent implements OnInit {
//   username: string = '';
//   password: string = '';
//   isLoggedIn: boolean = false;

  

//   constructor(private authService: AuthService, private router: Router) {}

//   ngOnInit() {
//     // ✅ Sync login status with AuthService
//     this.authService.isLoggedIn$.subscribe(status => {
//       this.isLoggedIn = status;
//     });

//     // ✅ Restore username if logged in
//     if (this.isLoggedIn) {
//       this.username = localStorage.getItem('username') || '';
//     }
//   }

//   login() {
//     if (this.authService.login(this.username, this.password)) {
//       alert('Login successful!');
//       this.router.navigate(['/products']); // Redirect after login
//     } else {
//       alert('Invalid username or password');
//     }
//   }

//   logout() {
//     this.authService.logout();
//     alert('Logged out successfully!');
//     this.router.navigate(['/login']);
//   }
// }


import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  username: string = '';
  password: string = '';
  isLoggedIn: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    // ✅ Subscribe to login status
    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });

    // ✅ Restore username if already logged in
    if (this.isLoggedIn) {
      this.username = localStorage.getItem('username') || '';
    }
  }

  // login() {
  //   console.log('Trying to login with:', this.username, this.password); // ✅ Debugging step

  //   if (this.authService.login(this.username, this.password)) {
  //     alert('Login successful!');
  //     console.log('Login successful!'); // ✅ Debugging step
  //     this.router.navigate(['/products']); // Redirect after login
  //   } else {
  //     alert('Invalid username or password');
  //     console.log('Login failed!'); // ✅ Debugging step
  //   }
  // }

  // login() {
  //   console.log("Trying to login with:", this.username, this.password);  // Add this
  
  //   const success = this.authService.login(this.username, this.password);
  
  //   if (success) {
  //     alert('Login successful!');
  //     this.router.navigate(['/products']);
  //   } else {
  //     alert('Invalid username or password');
  //   }
  // }


  login() {
    console.log("Trying to login with:", this.username, this.password);
  
    const success = this.authService.login(this.username, this.password);
  
    if (success) {
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome back!❀🌸✨',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        this.router.navigate(['/products']);
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: 'Invalid username or password',
        confirmButtonText: 'Try Again'
      });
    }
  }
  



//   logout() {
//     this.authService.logout();
  
//     Swal.fire({
//       icon: 'success',
//       title: 'Logged Out',
//       text: 'You have been logged out successfully!',
//       timer: 2000,
//       showConfirmButton: false
//     }).then(() => {
//       this.router.navigate(['/login']);
//     });
//   }
  
// }
logout() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Do you want to log out?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, logout!',
    cancelButtonText: 'Cancel'
  }).then((result) => {
    if (result.isConfirmed) {
      this.authService.logout();
      Swal.fire({
        icon: 'success',
        title: 'Logged Out',
        text: 'You have been logged out successfully!',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        this.router.navigate(['/login']);
      });
    }
  });
}
}
