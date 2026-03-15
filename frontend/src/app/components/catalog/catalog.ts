import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './catalog.html',
})
export class CatalogComponent implements OnInit {
  products: any[] = [];
  mensaje = '';
  loading = true;

  constructor(
    private productSvc: ProductService,
    private cartSvc: CartService,
    public authSvc: AuthService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.productSvc.getAll().subscribe({
      next: (p) => {
        this.products = p;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  addToCart(productId: string) {
    if (!this.authSvc.isLoggedIn()) {
      this.mensaje = 'Debes iniciar sesion para agregar al carrito';
      this.cdr.detectChanges();
      setTimeout(() => {
        this.mensaje = '';
        this.cdr.detectChanges();
      }, 3000);
      return;
    }
    this.cartSvc.addItem(productId).subscribe({
      next: (cart: any) => {
        this.cartSvc.updateCount(cart.items.length);
        this.mensaje = 'Producto agregado al carrito';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.mensaje = '';
          this.cdr.detectChanges();
        }, 2000);
      },
      error: () => {
        this.mensaje = 'Error al agregar al carrito';
        this.cdr.detectChanges();
      },
    });
  }
}
