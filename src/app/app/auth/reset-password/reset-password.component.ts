import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Meta, Title } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-reset-password',
   standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResetPasswordComponent {


  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);

  token = signal<string | null>(null);
  submitting = signal(false);
  serverError = signal<string | null>(null);
  serverSuccess = signal<string | null>(null);
  showPwd = signal(false);
  showConfirm = signal(false);

  /** group validator: confirm === password */
  private matchPasswords: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
    const pwd = group.get('password')?.value;
    const cfm = group.get('confirmPassword')?.value;
    return pwd && cfm && pwd === cfm ? null : { passwordMismatch: true };
  };

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [
      Validators.required,
      Validators.minLength(8),
      // at least one upper, one lower, one digit, one special
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/)
    ]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: this.matchPasswords });

  /** live meter: convert valueChanges → signal, then compute strength (0..4) */
  passwordValue = toSignal(this.form.controls.password.valueChanges, {
    initialValue: this.form.controls.password.value ?? ''
  });

  strength = computed(() => this.calcStrength(this.passwordValue() || ''));

  constructor() {
    // SEO: auth pages usually noindex
    this.title.setTitle('Reset Password | Opas Infra');
    this.meta.updateTag({ name: 'description', content: 'Reset your password securely.' });
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });

    // token from /reset-password?token=XYZ
    this.token.set(this.route.snapshot.queryParamMap.get('token'));
  }

  private calcStrength(v: string): number {
    let s = 0;
    if (v.length >= 8) s++;
    if (/[A-Z]/.test(v)) s++;
    if (/[a-z]/.test(v)) s++;
    if (/\d/.test(v)) s++;
    if (/[^\w\s]/.test(v)) s++;
    return Math.min(4, Math.max(0, s - 1)); // 0..4
  }

  toggle(field: 'pwd' | 'confirm') {
    field === 'pwd' ? this.showPwd.update(v => !v) : this.showConfirm.update(v => !v);
  }

  async submit() {
    this.serverError.set(null);
    this.serverSuccess.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (!this.token()) {
      this.serverError.set('Reset link is invalid or expired. Please request a new one.');
      return;
    }

    this.submitting.set(true);
    try {
      // 🔗 replace with your real API endpoint
      const body = {
        token: this.token(),
        email: this.form.value.email,
        newPassword: this.form.value.password
      };
      await this.http.post('/api/auth/reset-password', body).toPromise();

      this.serverSuccess.set('Password reset successfully. Redirecting…');
      setTimeout(() => this.router.navigateByUrl('/login'), 1200);
    } catch (e) {
      const err = e as HttpErrorResponse;
      const msg = err?.error?.message || 'Unable to reset password. Please try again.';
      this.serverError.set(msg);
    } finally {
      this.submitting.set(false);
    }
  }
}
