import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  form = { email: '', password: '' };
  error = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  onSubmit() {
    this.loading = true;
    this.error = '';
    this.auth.login(this.form).subscribe({
      next: (res) => {
        this.auth.saveSession(res.token, res.user);
        this.router.navigate([res.user.role === 'admin' ? '/admin' : '/catalog']);
      },
      error: () => {
        this.error = 'Credenciales incorrectas';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
