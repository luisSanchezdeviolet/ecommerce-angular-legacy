import { Component, signal, inject } from '@angular/core';
import { Product as ProductComponent } from '@products/components/product/product';
import { Product } from '@shared/models/product.model';
import { NgFor } from '@angular/common';
import { Header } from '@shared/components/header/header';
import { CartService } from '@shared/services/cart';
import { ProductService } from '@shared/services/product';
import { CategoryService } from '@shared/services/category';
import { Category } from '@shared/models/category.model';

@Component({
  selector: 'app-list',
  imports: [ProductComponent, NgFor],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent {

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  private cartService = inject(CartService);
  private productService = inject(ProductService);
  private categoryServices = inject(CategoryService);


  ngOnInit(): void {
    
    this.getProducts();
    this.getCategories();
  }


  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  private getProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
      },
      error: () => {

      }
    })
  }


  private getCategories() {
    this.categoryServices.getCategories().subscribe({
      next: (data) => {
        this.categories.set(data);
      },
      error: () => {

      }
    })
  }

}
