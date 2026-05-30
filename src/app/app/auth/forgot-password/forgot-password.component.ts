import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ForgotPasswordComponent {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);

  submitting = signal(false);
  serverError = signal<string | null>(null);
  serverSuccess = signal<string | null>(null);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  constructor() {
    // SEO: auth pages generally shouldn't be indexed
    this.title.setTitle('Forgot Password | Opas Infra');
    this.meta.updateTag({ name: 'description', content: 'Request a password reset link to your registered email.' });
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
  }

  async submit() {
    this.serverError.set(null);
    this.serverSuccess.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    try {
      // 🔗 Replace with your real API endpoint
      await this.http.post('/api/auth/forgot-password', {
        email: this.form.value.email
      }).toPromise();

      // Generic success to avoid account enumeration
      this.serverSuccess.set('If an account exists for that email, a reset link has been sent. Please check your inbox.');
      // Optional: redirect after some time
      // setTimeout(() => this.router.navigateByUrl('/login'), 1500);
    } catch (e) {
      const err = e as HttpErrorResponse;
      const msg = err?.error?.message || 'Something went wrong. Please try again in a moment.';
      this.serverError.set(msg);
    } finally {
      this.submitting.set(false);
    }
  }
}
