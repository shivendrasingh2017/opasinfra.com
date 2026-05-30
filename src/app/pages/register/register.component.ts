import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import {
  FormBuilder, FormGroup, Validators, AbstractControl,
  ValidationErrors, ReactiveFormsModule
} from '@angular/forms';
import { Title, Meta } from '@angular/platform-browser';

// Angular Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule }      from '@angular/material/input';
import { MatSelectModule }     from '@angular/material/select';
import { MatCheckboxModule }   from '@angular/material/checkbox';
import { MatButtonModule }     from '@angular/material/button';

const PHONE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const GST_REGEX   = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i;
const PAN_REGEX   = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;
const IFSC_REGEX  = /^[A-Z]{4}0[A-Z0-9]{6}$/i;
const PIN_REGEX   = /^\d{6}$/;

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule, RouterModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatCheckboxModule, MatButtonModule
  ]
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private title: Title,
    private meta: Meta
  ) {
    this.registerForm = this.fb.group(
      {
        // Contact
        firstName: ['', [Validators.required, Validators.minLength(2)]],
        lastName:  ['', [Validators.required, Validators.minLength(2)]],
        phone:     ['', [Validators.required, Validators.pattern(PHONE_REGEX)]],
        email:     ['', [Validators.required, Validators.pattern(EMAIL_REGEX)]],

        // Dropdowns
        country:     ['India', Validators.required],
        role:        ['vendor', Validators.required],
        companyType: ['proprietorship'],

        // Company
        companyName: ['', Validators.required],
        gst:         ['', [Validators.required, Validators.pattern(GST_REGEX)]],
        pan:         ['', [Validators.pattern(PAN_REGEX)]],
        cin:         [''],
        website:     [''],

        // Address
        addressLine: ['', Validators.required],
        city:        ['', Validators.required],
        state:       ['', Validators.required],
        pincode:     ['', [Validators.required, Validators.pattern(PIN_REGEX)]],

        // Optional banking
        bankHolder:  [''],
        bankAccount: [''],
        ifsc:        ['', [Validators.pattern(IFSC_REGEX)]],
        upiId:       [''],

        // Auth
        password:        ['', [Validators.required, Validators.minLength(8), this.hasLettersAndNumbers]],
        confirmPassword: ['', Validators.required],
        agree:           [false, Validators.requiredTrue],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  ngOnInit(): void {
    this.title.setTitle('Vendor Registration | Opas Infra / Opas Bizz');
    this.meta.updateTag({
      name: 'description',
      content: 'Create a vendor account to submit quotations, manage POs, invoices, and payments with Opas Infra / Opas Bizz.'
    });
    this.meta.updateTag({ name: 'robots', content: 'noindex,follow' });
  }

  // toggles
  togglePassword(): void { this.showPassword = !this.showPassword; }
  toggleConfirm(): void { this.showConfirmPassword = !this.showConfirmPassword; }

  // validators
  private passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const p = group.get('password')?.value;
    const c = group.get('confirmPassword')?.value;
    return p && c && p !== c ? { mismatch: true } : null;
  }
  private hasLettersAndNumbers(control: AbstractControl): ValidationErrors | null {
    const v = String(control.value || '');
    return /[A-Za-z]/.test(v) && /\d/.test(v) ? null : { alnum: true };
  }

  isInvalid(name: string): boolean {
    const c = this.registerForm.get(name);
    return !!(c && c.invalid && (c.touched || c.dirty));
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    const v = this.registerForm.value;
    const payload = {
      role: v.role,
      contact: { firstName: v.firstName, lastName: v.lastName, phone: v.phone, email: v.email, country: v.country },
      company: {
        name: v.companyName, type: v.companyType, gst: v.gst?.toUpperCase(),
        pan: (v.pan || '').toUpperCase(), cin: (v.cin || '').toUpperCase(), website: v.website,
        address: { line: v.addressLine, city: v.city, state: v.state, pincode: v.pincode }
      },
      banking: { holder: v.bankHolder, account: v.bankAccount, ifsc: (v.ifsc || '').toUpperCase(), upiId: v.upiId },
      auth: { password: v.password }
    };
    console.log('Register payload:', payload);
    this.router.navigate(['/login']);
  }
}
