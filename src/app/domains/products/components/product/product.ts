import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product as Products } from '../../../shared/components/counter/models/product.model';
import { UpperCasePipe, CurrencyPipe, DatePipe } from '@angular/common';
import { ReversePipe } from '@shared/pipes/reverse-pipe';
import { TimeAgoPipe } from '@shared/pipes/time-ago-pipe';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [UpperCasePipe, CurrencyPipe, DatePipe, ReversePipe, TimeAgoPipe, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  @Input({required: true}) product!: Products;

  @Output() addToCart = new EventEmitter();

  addToCartHandler() {
    this.addToCart.emit(this.product);
  }

}
