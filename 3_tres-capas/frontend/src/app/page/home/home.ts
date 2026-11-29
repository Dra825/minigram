import { Component, inject } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import { Post } from '../../components/post/post';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [Post, RouterLink, MatButtonModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  private readonly api: RestApiService = inject(RestApiService)
  posts = toSignal(
    this.api.listPosts().pipe(catchError(() => of([]))),
    { initialValue: [] }
  )
  public readonly restApi = inject(RestApiService);
}
