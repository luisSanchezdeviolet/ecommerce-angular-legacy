import { Injectable, signal } from '@angular/core';
import { Product } from '../components/counter/models/product.model';
import { computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  cart = signal<Product[]>([])
  total = computed(() => {
    const cart = this.cart();
    return cart.reduce((total, product) => total + product.price, 0);
  })

  constructor() {

  }


  addToCart(product: Product) {
    this.cart.update(state => [...state, product])
  }
  
}
