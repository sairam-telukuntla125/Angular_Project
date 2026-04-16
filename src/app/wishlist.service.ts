import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
 wishlist:any[] = [];
  constructor() { }
addToWishlist(obj:any){
    this.wishlist.push(obj);
    return "Product Added to Wishlist";
  }

  getWishlistItems(){
    return of(this.wishlist);
  }

  getWishlistLength(){
    return this.wishlist.length;
  }
}
