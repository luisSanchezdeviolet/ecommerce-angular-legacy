import { Component, Input, signal } from '@angular/core';
import { Product } from '../counter/models/product.model';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [NgFor],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  hideSideMenu = signal(true);
  @Input({ required: true}) cart: Product[] = [];

  toogleSideMenu() {
    this.hideSideMenu.update(prevState => !prevState);
  }
}
