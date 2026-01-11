// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkLoginStatus());
//   isLoggedIn$ = this.isLoggedInSubject.asObservable();
  
//   constructor() {}

//   login(username: string, password: string): boolean {
    
//     if (username === 'admin' && password === '1234') {
//       localStorage.setItem('isLoggedIn', 'true');
//       localStorage.setItem('username', username);
//       this.isLoggedInSubject.next(true);  // Notify components
//       return true;
//     }
//     return false;
//   }

//   logout() {
//     localStorage.removeItem('isLoggedIn');
//     localStorage.removeItem('username');
//     this.isLoggedInSubject.next(false);  // Notify components
//   }

//   checkLoginStatus(): boolean {
//     return localStorage.getItem('isLoggedIn') === 'true';
//   }
// }



import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkLoginStatus());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor() {}

  login(username: string, password: string): boolean {
    console.log('AuthService: Received login attempt with', username, password); //Debugstep

    if (username === 'karthik' && password === '1234') {
      console.log('AuthService: Login successful!'); //Debugstep
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', username);
      this.isLoggedInSubject.next(true);
      return true;
    }

    console.log('AuthService: Login failed!'); // Debugstep
    return false;
  }

  logout() {
    console.log('AuthService: Logging out'); //Debugstep
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    this.isLoggedInSubject.next(false);
  }

  checkLoginStatus(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
