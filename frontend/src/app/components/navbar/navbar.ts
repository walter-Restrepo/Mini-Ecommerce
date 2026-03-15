import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html'
})
export class NavbarComponent implements OnInit {
  cartCount = 0;

  constructor(
    public auth: AuthService, 
    private cartSvc: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cartSvc.cartCount$.subscribe(n => {
      this.cartCount = n;
      this.cdr.detectChanges();
    });
  }
}