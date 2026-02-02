import { Component } from '@angular/core';
import { Product } from '../../components/product/product';

@Component({
  selector: 'app-list',
  imports: [Product],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent {

  products = signal<Product>();

  fromChild(e: string) {
    console.log('Estamos en el padre');
    console.log(e)
  }

}
