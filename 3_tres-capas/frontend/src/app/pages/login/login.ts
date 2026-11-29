import { Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

import {
  form,
  FormField,
  required
} from '@angular/forms/signals';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { RestApiService } from '../../services/rest-api.service';

@Component({
  selector: 'app-login',
  imports: [
    FormField,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private restApi = inject(RestApiService);
  private router = inject(Router);

  protected username = form(signal(''), p => {
    required(p, {
      message: 'Username is required'
    });
  });

  protected password = form(signal(''), p => {
    required(p, {
      message: 'Password is required'
    });
  });

  hide = signal(true);
  loading = signal(false);
  loginError = signal(false);
  loginSuccess = signal(false);

  registerMode = signal(false);
  registerError = signal('');
  protected email = form(signal(''), p => required(p));

  changeMode() {
    this.registerMode.update(value => !value);
    this.registerError.set('');
    this.loginError.set(false);
    this.loginSuccess.set(false);
  }

  register() {
    const username = this.username().value().trim();
    const email = this.email().value().trim();
    const password = this.password().value();

    if (!username || !email || !password) {
      this.registerError.set('Rellena los tres campos.');
      return;
    }

    this.loading.set(true);
    this.registerError.set('');
    this.restApi.register(username, email, password).subscribe({
      next: () => {
        this.username().value.set(username);
        this.registerMode.set(false);
        this.enter();
      },
      error: (error) => {
        this.loading.set(false);
        this.registerError.set(error.status === 400
          ? 'El usuario o email ya está registrado.'
          : 'No se ha podido crear la cuenta.');
      }
    });
  }

  enter() {

    this.loginError.set(false);
    this.loginSuccess.set(false);

    const username = this.username().value();
    const password = this.password().value();
    
    if (!username.trim() || !password) {
      return;
    }

    this.loading.set(true);

    this.restApi.login(username, password).subscribe({

      next: (response) => {

        this.loading.set(false);

        if (response.success) {
          this.loginSuccess.set(true);
          console.log('Welcome!', username);
          this.router.navigate(['/']);
        } else {
          this.loginError.set(true);
        }

      },

      error: (error) => {
        this.loading.set(false);
        this.loginError.set(true);
        console.error(error);
      }

    });

  }

}