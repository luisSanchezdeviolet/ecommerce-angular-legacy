import { Component, signal, inject, Input, SimpleChanges } from '@angular/core';
import { Product as ProductComponent } from '@products/components/product/product';
import { Product } from '@shared/models/product.model';
import { NgFor } from '@angular/common';
import { Header } from '@shared/components/header/header';
import { CartService } from '@shared/services/cart';
import { ProductService } from '@shared/services/product';
import { CategoryService } from '@shared/services/category';
import { Category } from '@shared/models/category.model';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-list',
  imports: [ProductComponent, NgFor, RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export default class ListComponent {

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  private cartService = inject(CartService);
  private productService = inject(ProductService);
  private categoryServices = inject(CategoryService);
  @Input() category_id?: string;


  ngOnInit(): void {
    
    this.getCategories();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.getProducts();
  }


  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  private getProducts() {
    this.productService.getProducts(this.category_id).subscribe({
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
