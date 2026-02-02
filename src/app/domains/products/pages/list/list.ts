import { Component, signal, inject } from '@angular/core';
import { Product as ProductComponent } from '../../components/product/product';
import { Product } from '../../../shared/components/counter/models/product.model';
import { NgFor } from '@angular/common';
import { Header } from '../../../shared/components/header/header';
import { CartService } from '../../../shared/services/cart';

@Component({
  selector: 'app-list',
  imports: [ProductComponent, NgFor, Header],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent {

  products = signal<Product[]>([]);
  private cartService = inject(CartService);



  constructor() {
    const initProducts: Product[] = [
      {
        id: Date.now(),
        title: 'Pro 1',
        price: 100,
        image: 'https://picsum.photos/640/640?r=23',
        creationAt: new Date().toISOString()
      },
      {
        id: Date.now(),
        title: 'Pro 2',
        price: 200,
        image: 'https://picsum.photos/640/640?r=12',
        creationAt: new Date().toISOString()
      },
      {
        id: Date.now(),
        title: 'Pro 3',
        price: 200,
        image: 'https://picsum.photos/640/640?r=16',
        creationAt: new Date().toISOString()
      },
      {
        id: Date.now(),
        title: 'Pro 4',
        price: 100,
        image: 'https://picsum.photos/640/640?r=25',
        creationAt: new Date().toISOString()
      },
      {
        id: Date.now(),
        title: 'Pro 5',
        price: 200,
        image: 'https://picsum.photos/640/640?r=16',
        creationAt: new Date().toISOString()
      },
      {
        id: Date.now(),
        title: 'Pro 6',
        price: 200,
        image: 'https://picsum.photos/640/640?r=17',
        creationAt: new Date().toISOString()
      },
    ];
    this.products.set(initProducts);
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

}
