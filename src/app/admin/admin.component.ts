import { Component } from '@angular/core';
import { CartService } from '../cart.service';
import { WishlistService } from '../wishlist.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  len: any;
  wlen:any;
constructor(private cartService:CartService,private ws:WishlistService,private nv:Router){}
ngDoCheck() {

  this.len = this.cartService.getCartLength();
  this.wlen=this.ws.getWishlistLength();
}
username:any;

Logout(){
    localStorage.removeItem("userloggedin");
    this.nv.navigateByUrl("/");
  }

  ngOnInit(){
    if(localStorage.getItem("adminloggedin")){
      this.username= localStorage.getItem("adminloggedin");
    }else{
      this.nv.navigateByUrl("/");
    }
  }
}
