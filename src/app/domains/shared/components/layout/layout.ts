import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Header } from '../header/header';
@Component({
  selector: 'app-layout',
  imports: [RouterModule, Header],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
