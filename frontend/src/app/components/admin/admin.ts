import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
})
export class AdminComponent implements OnInit {
  products: any[] = [];
  form: any = {
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
  };
  editing = false;
  editId = '';
  mensaje = '';
  loading = true;

  constructor(private productSvc: ProductService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.productSvc.getAll().subscribe({
      next: (p) => {
        this.products = p;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  onSubmit() {
    const obs = this.editing
      ? this.productSvc.update(this.editId, this.form)
      : this.productSvc.create(this.form);

    obs.subscribe({
      next: () => {
        this.mensaje = this.editing
          ? '✅ Producto actualizado correctamente'
          : '✅ Producto creado correctamente';
        this.reset();
        this.load();
        setTimeout(() => (this.mensaje = ''), 3000);
      },
      error: () => (this.mensaje = '❌ Error al guardar producto'),
    });
  }

  edit(p: any) {
    this.editing = true;
    this.editId = p._id;
    this.form = {
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      stock: p.stock,
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  remove(id: string) {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    this.productSvc.remove(id).subscribe({
      next: () => {
        this.mensaje = 'Producto eliminado';
        this.load();
        setTimeout(() => (this.mensaje = ''), 3000);
      },
      error: () => (this.mensaje = '❌ Error al eliminar'),
    });
  }

  reset() {
    this.form = { name: '', description: '', price: 0, category: '', stock: 0 };
    this.editing = false;
    this.editId = '';
  }
}
