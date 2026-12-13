import { Component, OnInit, inject, input, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Timestamp } from 'rxjs';
import { RestApiService } from '../../services/rest-api.service';
import { Comments } from '../comments/comments';


// type DataPost = {
//   id: number;
//   username: string;
//   caption: string;
//   image_filename: string;
//   created_at: Timestamp<string>;
// }

@Component({
  imports: [MatButtonModule, MatCardModule, MatIconModule, Comments],
  selector: 'app-post',
  styleUrl: './post.css',
  templateUrl: './post.html',
})
export class Post implements OnInit {
  post = input<any | undefined>();

  private readonly restApiService = inject(RestApiService);

  liked = signal(false);
  likesCount = signal(0);

  ngOnInit(): void {
    const postId = this.post()?.id;
    if (postId === undefined || postId === null) {
      return;
    }

    this.restApiService.countLikes(postId).subscribe({
      next: (response) => this.likesCount.set(response?.count ?? 0),
    });

    this.restApiService.doILike(postId).subscribe({
      next: (response) => this.liked.set(!!response?.liked),
    });
  }

  canDeletePost(): boolean {
    return this.restApiService.isLoggedIn()
      && this.post()?.username === this.restApiService.getUsername();
  }

  deleteError = signal(false);

  deletePost(): void {
    const postId = this.post()?.id;
    if (postId == null) return;

    this.deleteError.set(false);
    this.restApiService.deletePost(postId).subscribe({
      next: () => window.location.reload(),
      error: () => this.deleteError.set(true)
    });
  }

  toggleLike(): void {
    const postId = this.post()?.id;
    if (postId === undefined || postId === null) {
      return;
    }

    const wasLiked = this.liked();

    this.restApiService.toggleLike(postId).subscribe({
      next: () => {
        this.liked.set(!wasLiked);
        this.likesCount.update((count) => Math.max(0, count + (wasLiked ? -1 : 1)));
      },
    });
  }
}
