import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Injectable, inject, signal } from '@angular/core';
import { tap, catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RestApiService {

  private apiURL = 'http://localhost';
  private traefikURL = 'http://frontend.localhost/api';
  private likesPort = '3001';
  private commentsPort = '3002';
  private postsPort = '3003';
  private authPort = '3004';
  private http = inject(HttpClient);

  private jwtTokenKey = 'jwt_token';
  private usernameKey = 'username';
  public isLoggedIn = signal(!!localStorage.getItem(this.jwtTokenKey));
  private headers: { [header: string]: string } = this.authHeaders();

  private authHeaders(): { [header: string]: string } {
    const token = localStorage.getItem(this.jwtTokenKey);
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }

  listPosts(): Observable<any> {
    const posts = this.http.get(this.traefikURL + '/posts/feed', { headers: this.headers });
    console.log("call from api", posts);
    return posts;
  }

  createPost(caption: string, image: File): Observable<any> {
    const post = new FormData();
    post.append('caption', caption);
    post.append('image', image);
    return this.http.post(
      this.traefikURL + '/posts/create-post',
      post,
      { headers: this.headers, responseType: 'text' }
    );
  }

  deletePost(postId: number) {
    return this.http.delete(this.traefikURL + '/posts/delete-post/' + postId, { headers: this.headers });
  }

  register(username: string, email: string, password: string) {
    return this.http.post(this.traefikURL + '/auth/register', { username, email, password }, {
      responseType: 'text'
    });
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(
      this.traefikURL + '/auth/login',
      { username, password }
    ).pipe(
      tap((response) => {
        if (response?.token) {
          localStorage.setItem(this.jwtTokenKey, response.token);
          localStorage.setItem(this.usernameKey, username);
          this.isLoggedIn.set(true);
          this.headers = this.authHeaders();
        }
      }),
      map((response) => ({
        ...response,
        success: !!response?.token
      })),
      catchError((error) => {
        console.error('Error en login:', error);
        this.isLoggedIn.set(false);
        return of({ success: false });
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.jwtTokenKey);
    localStorage.removeItem(this.usernameKey);
    this.isLoggedIn.set(false);
    this.headers = {};
    console.log('User logged out, JWT token removed from localStorage');
  }

  getUsername(): string | null {
    return localStorage.getItem(this.usernameKey);
  }

  listComments(postId: number): Observable<any> {
    return this.http.get(this.traefikURL + '/comments/list/' + postId, { headers: this.headers });
  }

  createComment(postId: number, comment: string): Observable<any> {
    return this.http.post(
      this.traefikURL + '/comments/create/' + postId,
      { comment },
      { headers: this.headers }
    );
  }

  deleteComment(commentId: number): Observable<any> {
    return this.http.post(this.traefikURL + '/comments/delete/' + commentId, {}, { headers: this.headers });
  }

  toggleLike(postId: number): Observable<any> {
    return this.http.get(this.traefikURL + '/like/switch-like/' + postId, { headers: this.headers });
  }

  doILike(postId: number): Observable<any> {
    return this.http.get(this.traefikURL + '/like/doILike/' + postId, { headers: this.headers });
  }

  countLikes(postId: number): Observable<any> {
    return this.http.get(this.traefikURL + '/like/count/' + postId, { headers: this.headers });
  }

}
