import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private url = `${environment.apiUrl}/products`;

  constructor(
    private http: HttpClient,
    private auth: AuthService,
  ) {}

  private headers() {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` });
  }

  getAll() {
    return this.http.get<any[]>(this.url);
  }
  getOne(id: string) {
    return this.http.get<any>(`${this.url}/${id}`);
  }
  create(data: any) {
    return this.http.post(this.url, data, { headers: this.headers() });
  }
  update(id: string, data: any) {
    return this.http.put(`${this.url}/${id}`, data, { headers: this.headers() });
  }
  remove(id: string) {
    return this.http.delete(`${this.url}/${id}`, { headers: this.headers() });
  }
}
