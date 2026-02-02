import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product as Products } from '../../../shared/components/counter/models/product.model';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  @Input({required: true}) product!: Products;

  @Output() addToCart = new EventEmitter();

  addToCartHandler() {
    console.log('Click from child');
    this.addToCart.emit('Hola este es un msg desde el hijo' + this.product.title);
  }

}
