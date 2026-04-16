import { Component } from '@angular/core';
import { WishlistService } from '../wishlist.service';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent {
 wishlistItems:any;

  constructor(private ws:WishlistService){}

  ngOnInit(){
    this.ws.getWishlistItems().subscribe((res)=>{
      this.wishlistItems = res;
    });
  }

  
}
