import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrls: ['./form.css']
})
export class FormulaireComponent {
  form: FormGroup;

  nameSuggestions: string[] = [];
  emailSuggestions: string[] = [];
  messageSuggestions: string[] = [];

  allNames: string[] = [];
  allEmails: string[] = [];
  allMessages: string[] = [];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });

    // Charger les historiques depuis localStorage
    const savedNames = localStorage.getItem('formNames');
    const savedEmails = localStorage.getItem('formEmails');
    const savedMessages = localStorage.getItem('formMessages');

    this.allNames = savedNames ? JSON.parse(savedNames) : [];
    this.allEmails = savedEmails ? JSON.parse(savedEmails) : [];
    this.allMessages = savedMessages ? JSON.parse(savedMessages) : [];

    // Autocomplétion en fonction de la saisie
    this.form.get('name')?.valueChanges.subscribe(value => {
      this.nameSuggestions = value
        ? this.allNames.filter(n => n.toLowerCase().startsWith(value.toLowerCase()))
        : [];
    });

    this.form.get('email')?.valueChanges.subscribe(value => {
      this.emailSuggestions = value
        ? this.allEmails.filter(e => e.toLowerCase().startsWith(value.toLowerCase()))
        : [];
    });

    this.form.get('message')?.valueChanges.subscribe(value => {
      this.messageSuggestions = value
        ? this.allMessages.filter(m => m.toLowerCase().startsWith(value.toLowerCase()))
        : [];
    });
  }

  selectSuggestion(field: 'name' | 'email' | 'message', value: string) {
    this.form.get(field)?.setValue(value);
    if (field === 'name') this.nameSuggestions = [];
    if (field === 'email') this.emailSuggestions = [];
    if (field === 'message') this.messageSuggestions = [];
  }

  submit() {
    if (this.form.valid) {
      const { name, email, message } = this.form.value;

      // Sauvegarder chaque champ
      if (name && !this.allNames.includes(name)) {
        this.allNames.push(name);
        localStorage.setItem('formNames', JSON.stringify(this.allNames));
      }
      if (email && !this.allEmails.includes(email)) {
        this.allEmails.push(email);
        localStorage.setItem('formEmails', JSON.stringify(this.allEmails));
      }
      if (message && !this.allMessages.includes(message)) {
        this.allMessages.push(message);
        localStorage.setItem('formMessages', JSON.stringify(this.allMessages));
      }

      console.log('Form submitted', this.form.value);
      alert('Formulaire envoyé ! ✅');
      this.form.reset();
      this.nameSuggestions = [];
      this.emailSuggestions = [];
      this.messageSuggestions = [];
    } else {
      this.form.markAllAsTouched();
    }
  }
}
