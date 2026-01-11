// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { LoginComponent } from './login.component';

// describe('LoginComponent', () => {
//   let component: LoginComponent;
//   let fixture: ComponentFixture<LoginComponent>;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       declarations: [LoginComponent]
//     });
//     fixture = TestBed.createComponent(LoginComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
[x: string]: any;
  username: string = '';
  password: string = '';

  // Set your own username & password manually
  private correctUsername = 'admin';
  private correctPassword = 'password123';

  constructor(private router: Router) {}

  login() {
    if (this.username === this.correctUsername && this.password === this.correctPassword) {
      localStorage.setItem('userToken', 'loggedIn'); // Save login status
      alert('Login Successful!');
      this.router.navigate(['/products']); // Redirect to the product page
    } else {
      alert('Invalid Username or Password');
    }
  }
}
