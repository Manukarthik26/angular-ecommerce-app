import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'add-to-cart';
  showHeader = true;
  showFooter = true;

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // Hide header,footer on login page
        
        const isLogin = event.url === '/login';
        this.showHeader = !isLogin;
        this.showFooter = !isLogin;
}
    });
  }
}
