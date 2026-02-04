import { Component, signal, inject } from '@angular/core';
import { Product as ProductComponent } from '../../components/product/product';
import { Product } from '../../../shared/components/counter/models/product.model';
import { NgFor } from '@angular/common';
import { Header } from '../../../shared/components/header/header';
import { CartService } from '../../../shared/services/cart';
import { ProductService } from '../../../shared/services/product';

@Component({
  selector: 'app-list',
  imports: [ProductComponent, NgFor, Header],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent {

  products = signal<Product[]>([]);
  private cartService = inject(CartService);
  private productService = inject(ProductService);


  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
      },
      error: () => {
        
      }
    })
    
  }


  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

}
