import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.html',
})
export class CartComponent implements OnInit {
  items: any[] = [];
  loading = true;
  mensaje = '';

  constructor(
    private cartSvc: CartService,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadCart();
  }

  loadCart() {
    console.log('Cargando carrito...');
    this.cartSvc.getCart().subscribe({
      next: (cart: any) => {
        console.log('Carrito recibido:', cart);
        this.items = cart.items || [];
        this.loading = false;
        this.cartSvc.updateCount(this.items.length);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error carrito:', err);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  updateQuantity(productId: string, quantity: number) {
    if (quantity < 1) return;
    this.cartSvc.updateQuantity(productId, quantity).subscribe({
      next: (cart: any) => {
        this.items = cart.items || [];
        this.cartSvc.updateCount(this.items.length);
        this.cdr.detectChanges();
      },
    });
  }

  remove(productId: string) {
    this.cartSvc.removeItem(productId).subscribe({
      next: (cart: any) => {
        this.items = cart.items || [];
        this.cartSvc.updateCount(this.items.length);
        this.mensaje = '✅ Producto eliminado';
        setTimeout(() => (this.mensaje = ''), 2000);
        this.cdr.detectChanges();
      },
    });
  }

  clear() {
    if (!confirm('¿Vaciar el carrito?')) return;
    this.cartSvc.clearCart().subscribe(() => {
      this.items = [];
      this.cartSvc.updateCount(0);
      this.cdr.detectChanges();
    });
  }

  get total() {
    return this.items.reduce((acc, i) => acc + i.product?.price * i.quantity, 0);
  }
}
