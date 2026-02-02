import { Component, Input, signal } from '@angular/core';
import { Product } from '../counter/models/product.model';
import { NgFor } from '@angular/common';
import { SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [NgFor],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  hideSideMenu = signal(true);
  @Input({ required: true}) cart: Product[] = [];
  total = signal(0);


  ngOnChanges(changes: SimpleChanges): void {
    const cart = changes['cart'];
    if(cart) {
      this.total.set(this.calcTotal());
    }
    
  }

  toogleSideMenu() {
    this.hideSideMenu.update(prevState => !prevState);
  }

  calcTotal() {
    return this.cart.reduce((total, product) => total + product.price, 0);
  }
}
