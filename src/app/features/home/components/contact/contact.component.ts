import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  submitted = signal(false);

  contactForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      fname: ['', Validators.required],
      lname: [''],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      interest: [''],
      message: ['']
    });
  }

  openCalendly() {
    const calendly = (window as any).Calendly;

    if (calendly) {
      calendly.initPopupWidget({
        url: 'https://calendly.com/malkrispvtltd/30min'
      });
    }
  }

  submitForm() {
    if (this.contactForm.invalid) {
      alert('Please fill required fields');
      return;
    }

    console.log(this.contactForm.value);

    this.submitted.set(true);
    this.contactForm.reset();

    setTimeout(() => this.submitted.set(false), 4000);
  }
}