import { Component, inject, Input, signal } from '@angular/core';
import { Product } from '@shared/components/counter/models/product.model';
import { ProductService } from '@shared/services/product';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {

  @Input() id?: string;

  private productService = inject(ProductService);
  product = signal<Product | null>(null)

  ngOnInit() {
    console.log(this.id)
    if(this.id) {
      this.productService.getProduct(this.id)
      .subscribe({
        next: (product) => {
          this.product.set(product);
        }
      })
    }
  }

}
