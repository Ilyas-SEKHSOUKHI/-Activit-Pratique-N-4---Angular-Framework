import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
  standalone: true,
})
export class Products {
  products = [
    { name: 'Computer', price: 2300, selected: true },
    { name: 'Printer', price: 1200, selected: false },
    { name: 'Smart Phone', price: 11000, selected: true }
  ];
}
