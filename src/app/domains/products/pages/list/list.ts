import { Component, signal } from '@angular/core';
import { Product as ProductComponent } from '../../components/product/product';
import { Product } from '../../../shared/components/counter/models/product.model';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-list',
  imports: [ProductComponent, NgFor],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent {

  products = signal<Product[]>([]);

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
    ];
    this.products.set(initProducts);
  }

  fromChild(e: string) {
    console.log('Estamos en el padre');
    console.log(e)
  }

}
