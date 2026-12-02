
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonSpinner,
  IonImg,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonButtons,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonSpinner,
    IonImg,
    IonGrid,
    IonRow,
    IonCol
  ],
})
export class ProductosPage implements OnInit {
  private productService = inject(ProductService);
  themeService = inject(ThemeService);

  products: Product[] = [];
  loading = false;
  error = '';

  currentPage = 1;
  pageSize = 8;
  totalProducts = 0;

  get totalPages(): number {
    return Math.ceil(this.totalProducts / this.pageSize);
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';

    const skip = (this.currentPage - 1) * this.pageSize;

    this.productService.getProducts(this.pageSize, skip).subscribe({
      next: (response) => {
        this.products = response.products;
        this.totalProducts = response.total;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se han podido cargar los productos. Inténtalo de nuevo.';
        this.loading = false;
      }
    });
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadProducts();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadProducts();
    }
  }

  getStockValue(product: Product): number {
    return product.stock * product.price *
      (1 - product.discountPercentage / 100);
  }
}
