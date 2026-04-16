import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor() { }
   products=[
    {
      productId:1,
    productName:'Intro to Python',
    productModel:' Paul J. Deitel / Harvey M. Deitel ',
    productPrice:785,
    productImage:'https://m.media-amazon.com/images/I/51PzX0ZSULL._SY425_.jpg'

  },
  {
    productId:2,
    productName:'Rich Dad Poor Dad',
    productModel:' Robert T. Kiyosaki',
    productPrice:379,
    productImage:'https://cdn.kobo.com/book-images/1200d87a-ec1d-4651-826d-52afb86d10f1/353/569/90/False/rich-dad-poor-dad-10.jpg'
  },
  {
    productId:3,
    productName:'Java Book',
    productModel:'12th Edition',
    productPrice:1699,
    productImage:'https://m.media-amazon.com/images/I/61VZmI-+FKL._SX342_SY445_FMwebp_.jpg'
  },
  {
    productId:4,
    productName:'Before You Start Up',
    productModel:'Pankaj Goyal',
    productPrice:'801',
    productImage:'https://m.media-amazon.com/images/I/81luu9cp+xS._SY342_.jpg'
    },
    {
    productId:5,
    productName:'100 Great Business Ideas',
    productModel:'Jeremy kourdi',
    productPrice:'299',
    productImage:'https://m.media-amazon.com/images/I/61RIsSY0wlL._SY522_.jpg'
    },
    {
    productId:6,
    productName:'Think and Grow Rich by Napoleon Hill',
    productModel:'Napoleon Hill',
    productPrice:'801',
    productImage:'https://m.media-amazon.com/images/I/51cibmdlSHL._SY342_.jpg'
    }
  ]
getProducts(){
    return of(this.products);
  }


  getProductById(pid:any){
    var reqProduct = this.products.find((p: {productId: any; }) => p.productId==pid);
    return reqProduct;
  }
}
