
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RestApiService {

  private apiURL = 'http://localhost:3000';
  private http = inject(HttpClient);

  listPosts(): Observable<any> {
    return this.http.get<any>(this.apiURL + '/posts/feed');
  }
}
