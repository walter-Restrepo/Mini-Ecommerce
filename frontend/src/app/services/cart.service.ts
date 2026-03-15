import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private url = `${environment.apiUrl}/cart`;
  cartCount$ = new BehaviorSubject<number>(0);

  constructor(
    private http: HttpClient,
    private auth: AuthService,
  ) {}

  private headers() {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` });
  }

  getCart() {
    return this.http.get<any>(this.url, { headers: this.headers() });
  }

  addItem(productId: string, quantity = 1) {
    return this.http.post(`${this.url}/add`, { productId, quantity }, { headers: this.headers() });
  }

  removeItem(productId: string) {
    return this.http.delete(`${this.url}/remove/${productId}`, { headers: this.headers() });
  }

  updateQuantity(productId: string, quantity: number) {
    return this.http.put(
      `${this.url}/update/${productId}`,
      { quantity },
      { headers: this.headers() },
    );
  }

  clearCart() {
    return this.http.delete(`${this.url}/clear`, { headers: this.headers() });
  }

  updateCount(n: number) {
    this.cartCount$.next(n);
  }
}
