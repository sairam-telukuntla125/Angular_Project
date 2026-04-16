import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() {}
    cart:any[] =[];
    addtoCart(obj:any){
      this.cart.push(obj);
      return "product Added to Cart";
    }
    getCartItems(){
      return of(this.cart);
    }

    getCartLength(){
      return this.cart.length;
    }
}
