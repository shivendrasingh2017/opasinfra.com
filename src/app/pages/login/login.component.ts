import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar'; // For popup
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  showPassword = false;

  constructor(private fb: FormBuilder, private http: HttpClient, private snackBar: MatSnackBar, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;

      this.http
        .post('http://localhost:3000/auth/login', { email, password }, { observe: 'response' })
        .subscribe({
          next: (res: any) => {
            if (res.status === 200) {
              // ✅ Save tokens
              localStorage.setItem('accessToken', res.body.accessToken);
              localStorage.setItem('refreshToken', res.body.refreshToken);

              this.snackBar.open('Login successful!', 'Close', {
                duration: 3000,
                panelClass: ['custom-snackbar'],
                verticalPosition: 'top'
              });

              // redirect to dashboard/home
              this.router.navigate(['/']);
            }
          },
          error: (err) => {
            if (err.status === 400) {
              this.snackBar.open('Bad request. Please check your input.', 'Close', {
                duration: 3000,
                panelClass: ['custom-snackbar'],
                verticalPosition: 'top'
              });
            } else if (err.status === 401) {
              this.snackBar.open('Invalid credentials. Please try again.', 'Close', {
                duration: 3000,
                panelClass: ['custom-snackbar'],
                verticalPosition: 'top'
              });
            } else {
              this.snackBar.open('Something went wrong. Try again later.', 'Close', {
                duration: 3000,
                panelClass: ['custom-snackbar'],
                verticalPosition: 'top'
              });
            }
          },
        });
    }
  }
}
