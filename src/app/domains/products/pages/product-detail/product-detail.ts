import { Component, inject, Input, signal } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { ProductService } from '@shared/services/product';
import { UpperCasePipe } from '@angular/common';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [UpperCasePipe, NgFor],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {

  @Input() id?: string;

  private productService = inject(ProductService);
  product = signal<Product | null>(null)
  cover = signal('');

  ngOnInit() {
    console.log(this.id)
    if(this.id) {
      this.productService.getProduct(this.id)
      .subscribe({
        next: (product) => {
          this.product.set(product);
          if(product.images.length > 0) {
            this.cover.set(product.images[0]);
          }
        }
      })
    }
  }

  changeCover(newImg: string) {
    this.cover.set(newImg)
  }

}
