import { Component, inject, Input, signal } from '@angular/core';
import { Product } from '../counter/models/product.model';
import { NgFor } from '@angular/common';
import { SimpleChanges } from '@angular/core';
import { CartService } from '../../services/cart';
import { RouterLink, RouterLinkActive, RouterModule, RouterLinkWithHref } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [NgFor, RouterLink, RouterLinkActive, RouterModule, RouterLinkWithHref],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  hideSideMenu = signal(true);
  private cartService = inject(CartService);
  cart = this.cartService.cart;
  total = this.cartService.total;

  toogleSideMenu() {
    this.hideSideMenu.update(prevState => !prevState);
  }

  
}
