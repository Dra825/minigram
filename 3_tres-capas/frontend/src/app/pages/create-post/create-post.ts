import { Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { form, required } from '@angular/forms/signals';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { RestApiService } from '../../services/rest-api.service';

@Component({
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  selector: 'app-create-post',
  styleUrl: './create-post.css',
  templateUrl: './create-post.html',
})
export class CreatePost {

  private restApi = inject(RestApiService);
  private router = inject(Router);

  protected caption = form(signal(''), p => {
    required(p, {
      message: 'Description is required'
    });
  });

  image = signal<File | null>(null);
  loading = signal(false);
  createPostError = signal(false);
  createPostSuccess = signal(false);

  updateCaption(event: Event): void {
    const inputElement = event.target;
    if (inputElement instanceof HTMLTextAreaElement) {
      this.caption().value.set(inputElement.value);
    }
  }

  updateImage(event: Event): void {
    const inputElement = event.target;
    if (inputElement instanceof HTMLInputElement) {
      this.image.set(inputElement.files?.item(0) ?? null);
    }
  }

  onSubmit(event?: Event): void {
    event?.preventDefault();

    if (this.loading()) {
      return;
    }

    this.createPostError.set(false);
    this.createPostSuccess.set(false);

    const caption = this.caption().value();
    const image = this.image();

    if (!caption.trim() || !image) {
      return;
    }

    this.loading.set(true);

    this.restApi.createPost(caption, image).subscribe({
      next: () => {
        this.loading.set(false);
        this.createPostSuccess.set(true);
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.loading.set(false);
        this.createPostError.set(true);
        console.error('Upload failed:', error);
      }
    });
  }

}
