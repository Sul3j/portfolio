import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../environments/environment';
import { RevealDirective } from '../shared/reveal.directive';
import { CONTACT_EMAIL, SOCIALS } from '../shared/socials';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  sending = false;
  email = CONTACT_EMAIL;
  socials = SOCIALS.filter((s) => s.label !== 'E-mail');

  constructor(private fb: FormBuilder, private http: HttpClient, private toastr: ToastrService) {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  invalid(name: string): boolean {
    const c = this.contactForm.get(name);
    return !!c && c.invalid && c.touched;
  }

  sendEmail() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.toastr.warning('Uzupełnij wszystkie pola formularza.');
      return;
    }
    this.sending = true;

    this.http.post(`${environment.apiUrl}/contact/`, this.contactForm.value).subscribe({
      next: () => {
        this.sending = false;
        this.contactForm.reset();
        this.toastr.success('Dzięki! Wiadomość została wysłana.');
      },
      error: () => {
        this.sending = false;
        this.toastr.error('Nie udało się wysłać wiadomości. Spróbuj ponownie.');
      }
    });
  }
}
