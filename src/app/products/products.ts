import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { ProductService } from '../services/product';

@Component({
  imports: [NgIf],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
  standalone: true,
})
export class Products implements OnInit {
  products: any;
  constructor(private productService: ProductService) {}
  ngOnInit() {
    this.getAllProducts();
  }

  getAllProducts(){
    this.products = this.productService.getAllProducts();
  }

  handleDelete(product: any) {
    let v = confirm('etes vous sur de vouloire supprimer ?');
    if (v == true) {
      this.productService.deleteProduct(product);
      this.getAllProducts();
    }
  }
}
