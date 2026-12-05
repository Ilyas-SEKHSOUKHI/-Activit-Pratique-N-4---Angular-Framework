import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  imports: [NgIf],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
  standalone: true,
})
export class Products implements OnInit {
  products: any;
  constructor() {}
  ngOnInit() {
    this.products = [
      { id: 1, name: 'Computer', price: 2300, selected: true },
      { id: 2, name: 'Printer', price: 1200, selected: false },
      { id: 3, name: 'Smart Phone', price: 11000, selected: true },
    ];
  }
  handleDelete(product: any) {
    let v = confirm("etes vous sur de vouloire supprimer ?");
    if(v==true){
      this.products = this.products.filter((p: any) => p.id != product.id);
    }
  }
}
