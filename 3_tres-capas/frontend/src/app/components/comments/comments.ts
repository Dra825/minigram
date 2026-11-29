import { Component, Input, signal, inject, OnInit } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { MatIconModule } from '@angular/material/icon';
import { RestApiService } from '../../services/rest-api.service';

interface Comment {
  id: number;
  content: string;
  user_id: number;
  username: string;
  avatar_filename: string | null;
}

@Component({
  imports: [FormField, MatIconModule],
  selector: 'app-comments',
  styleUrl: './comments.css',
  templateUrl: './comments.html',
})
export class Comments implements OnInit {

  @Input() postId?: number;

  private readonly restApiService = inject(RestApiService);

  comments = signal<Comment[]>([]);
  commentError = signal(false);

  protected newComment = form(signal(''), (path) => {
    required(path, { message: 'Escribe un comentario' });
  });

  ngOnInit(): void {
    this.loadComments();
  }

  private loadComments(): void {
    if (this.postId === undefined || this.postId === null) {
      return;
    }

    this.restApiService.listComments(this.postId).subscribe({
      next: (comments) => this.comments.set(comments),
      error: () => this.comments.set([]),
    });
  }

  submitComment(): void {
    const content = this.newComment().value().trim();

    if (!content || this.postId === undefined || this.postId === null) {
      return;
    }

    this.commentError.set(false);

    this.restApiService.createComment(this.postId, content).subscribe({
      next: () => {
        this.newComment().value.set('');
        this.loadComments();
      },
      error: () => {
        this.commentError.set(true);
      },
    });
  }

  deleteComment(commentId: number): void {
    this.restApiService.deleteComment(commentId).subscribe({
      next: () => {
        this.comments.update((comments) => comments.filter((comment) => comment.id !== commentId));
      },
      error: () => {
        console.error('No se pudo borrar el comentario.');
      },
    });
  }

  canDelete(comment: Comment): boolean {
    return this.restApiService.isLoggedIn()
      && comment.username === this.restApiService.getUsername();
  }
}
