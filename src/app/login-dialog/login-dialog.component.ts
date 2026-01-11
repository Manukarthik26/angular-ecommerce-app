import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-login-dialog',
  templateUrl: './login-dialog.component.html',
  styleUrls: ['./login-dialog.component.scss']
})
export class LoginDialogComponent {
  username: string = '';
  password: string = '';

  constructor(private dialogRef: MatDialogRef<LoginDialogComponent>) {}

  login() {
    console.log('Username:', this.username, 'Password:', this.password);
    // Close dialog on successful login (for now)
    this.dialogRef.close();
  }
}
